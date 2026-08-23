/**
 * Cybernetic Visualization
 * D3.js based feedback loop diagram
 */

const W = 600, H = 420;
const cx = W / 2, cy = H / 2 + 10;
const R = 150;

export const nodes = [
  {
    id: 'action',
    label: 'User Action',
    desc: 'Click · share · refer',
    angle: -Math.PI / 2,
    color: '#00d4ff',
    icon: '⚡',
    glow: 'rgba(0,212,255,0.15)'
  },
  {
    id: 'reward',
    label: 'Visual Reward',
    desc: 'Confetti · golden chime',
    angle: 0,
    color: '#ffd700',
    icon: '✨',
    glow: 'rgba(255,215,0,0.18)'
  },
  {
    id: 'status',
    label: 'Status Bar',
    desc: 'Points · level ascend',
    angle: Math.PI / 2,
    color: '#00ff88',
    icon: '📊',
    glow: 'rgba(0,255,136,0.12)'
  },
  {
    id: 'flex',
    label: 'Social Flex',
    desc: 'Share prompt · bragging',
    angle: Math.PI,
    color: '#ff6bff',
    icon: '🔥',
    glow: 'rgba(255,107,255,0.12)'
  }
];

nodes.forEach(n => {
  n.x = cx + R * Math.cos(n.angle);
  n.y = cy + R * Math.sin(n.angle);
});

const links = [
  { source: 0, target: 1, label: 'trigger' },
  { source: 1, target: 2, label: 'reward → status' },
  { source: 2, target: 3, label: 'status → flex' },
  { source: 3, target: 0, label: 'flex → action' }
];

function pathBetween(i, j) {
  const a = nodes[i], b = nodes[j];
  const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.sqrt(dx * dx + dy * dy);
  const nx = -dy / len, ny = dx / len;
  const offset = 42;
  const cp = { x: mid.x + nx * offset, y: mid.y + ny * offset };
  return `M${a.x},${a.y} Q${cp.x},${cp.y} ${b.x},${b.y}`;
}

let svg, tooltip;

export function initViz(svgSelector) {
  svg = d3.select(svgSelector);
  
  // Setup Tooltip
  tooltip = d3.select('body').append('div')
    .attr('class', 'node-tooltip')
    .style('position', 'absolute');

  // Definitions for filters
  const defs = svg.append('defs');
  
  const filter = defs.append('filter').attr('id', 'glow');
  filter.append('feGaussianBlur').attr('stdDeviation', '3').attr('result', 'blur');
  const merge = filter.append('feMerge');
  merge.append('feMergeNode').attr('in', 'blur');
  merge.append('feMergeNode').attr('in', 'SourceGraphic');

  const filter2 = defs.append('filter').attr('id', 'nodeGlow');
  filter2.append('feGaussianBlur').attr('stdDeviation', '8').attr('result', 'blur');
  const m2 = filter2.append('feMerge');
  m2.append('feMergeNode').attr('in', 'blur');
  m2.append('feMergeNode').attr('in', 'SourceGraphic');

  // Draw Links
  const linkGroup = svg.append('g').attr('class', 'links');
  links.forEach((l, idx) => {
    const d = pathBetween(l.source, l.target);
    linkGroup.append('path')
      .attr('d', d)
      .attr('fill', 'none')
      .attr('stroke', 'rgba(255,255,255,0.06)')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 6')
      .attr('class', `link-path link-path-${idx}`)
      .attr('data-source', l.source)
      .attr('data-target', l.target);
      
    // Arrow markers
    const temp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    temp.setAttribute('d', d);
    const pathLen = temp.getTotalLength();
    const pt = temp.getPointAtLength(pathLen * 0.88);
    const p1 = temp.getPointAtLength(pathLen * 0.85);
    const p2 = temp.getPointAtLength(pathLen * 0.92);
    const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI;

    svg.append('polygon')
      .attr('points', '-6,-4 6,0 -6,4')
      .attr('fill', 'rgba(255,215,0,0.12)')
      .attr('transform', `translate(${pt.x},${pt.y}) rotate(${ang})`)
      .attr('class', `arrow arrow-${idx}`);
  });

  // Flow Particles
  const flowGroup = svg.append('g').attr('class', 'flow-particles');
  const flowParticles = [];

  function createFlowParticle(linkIdx) {
    const l = links[linkIdx];
    const d = pathBetween(l.source, l.target);
    return {
      linkIdx,
      path: d,
      t: Math.random(),
      speed: 0.002 + Math.random() * 0.003,
      size: 2.5 + Math.random() * 2,
      color: d3.interpolateRgb(nodes[l.source].color, nodes[l.target].color)(Math.random())
    };
  }

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 6; j++) {
      const p = createFlowParticle(i);
      p.t = j / 6 + Math.random() * 0.05;
      flowParticles.push(p);
    }
  }

  function getPointOnPath(pathD, t) {
    const temp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    temp.setAttribute('d', pathD);
    const len = temp.getTotalLength();
    const pt = temp.getPointAtLength(t * len);
    return { x: pt.x, y: pt.y };
  }

  function updateFlowParticles() {
    flowGroup.selectAll('circle').remove();
    flowParticles.forEach(p => {
      p.t += p.speed;
      if (p.t > 1) p.t = 0;
      const pt = getPointOnPath(p.path, p.t);
      flowGroup.append('circle')
        .attr('cx', pt.x)
        .attr('cy', pt.y)
        .attr('r', p.size)
        .attr('fill', p.color)
        .attr('opacity', 0.6 + 0.4 * Math.sin(p.t * Math.PI))
        .attr('filter', 'url(#glow)');
    });
    requestAnimationFrame(updateFlowParticles);
  }

  updateFlowParticles();

  // Center Emblem
  const center = svg.append('g').attr('class', 'center-emblem');
  center.append('text')
    .attr('x', cx)
    .attr('y', cy + 2)
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'central')
    .attr('font-size', '28')
    .attr('fill', 'rgba(255,215,0,0.08)')
    .attr('font-weight', '800')
    .attr('letter-spacing', '2')
    .text('⟳');

  center.append('text')
    .attr('x', cx)
    .attr('y', cy + 38)
    .attr('text-anchor', 'middle')
    .attr('font-size', '8')
    .attr('fill', 'rgba(255,255,255,0.08)')
    .attr('letter-spacing', '1.5')
    .text('CYBERNETIC');

  // Draw Nodes
  const nodeGroup = svg.append('g').attr('class', 'nodes');
  nodes.forEach((n, i) => {
    const g = nodeGroup.append('g')
      .attr('class', `node node-${n.id}`)
      .attr('data-id', n.id)
      .style('cursor', 'pointer');

    g.append('circle')
      .attr('cx', n.x)
      .attr('cy', n.y)
      .attr('r', 32)
      .attr('fill', n.color)
      .attr('opacity', 0.04)
      .attr('filter', 'url(#nodeGlow)');

    g.append('circle')
      .attr('cx', n.x)
      .attr('cy', n.y)
      .attr('r', 24)
      .attr('fill', 'rgba(10,12,24,0.7)')
      .attr('stroke', n.color)
      .attr('stroke-width', 2.5)
      .attr('filter', 'url(#glow)')
      .attr('class', 'node-circle');

    g.append('text')
      .attr('x', n.x)
      .attr('y', n.y + 1)
      .attr('text-anchor', 'middle')
      .attr('dominant-baseline', 'central')
      .attr('font-size', '20')
      .attr('fill', n.color)
      .attr('class', 'node-icon')
      .text(n.icon);

    const labelY = n.y + 42;
    g.append('text')
      .attr('x', n.x)
      .attr('y', labelY)
      .attr('text-anchor', 'middle')
      .attr('font-size', '11')
      .attr('font-weight', '600')
      .attr('fill', 'rgba(255,255,255,0.7)')
      .attr('letter-spacing', '0.3')
      .attr('class', 'node-label')
      .text(n.label);

    g.on('mouseenter', function(event) {
      d3.select(this).select('.node-circle')
        .transition().duration(300)
        .attr('stroke-width', 4)
        .attr('r', 27);
      showTooltip(n, n.x, n.y - 40);
    }).on('mouseleave', function() {
      d3.select(this).select('.node-circle')
        .transition().duration(300)
        .attr('stroke-width', 2.5)
        .attr('r', 24);
      hideTooltip();
    });
  });
}

function showTooltip(n, x, y) {
  const containerRect = document.getElementById('viz-container').getBoundingClientRect();
  tooltip.html(`<div class="tt-label">${n.icon} ${n.label}</div><div class="tt-desc">${n.desc}</div>`)
    .classed('visible', true)
    .style('left', (containerRect.left + x + 20) + 'px')
    .style('top', (containerRect.top + y - 20) + 'px');
}

export function hideTooltip() {
  if (tooltip) tooltip.classed('visible', false);
}

export function animateNode(nodeId, scale = 1.25) {
  const g = d3.select(`.node-${nodeId}`);
  const baseR = 24;
  
  g.select('.node-circle')
    .transition().duration(200)
    .attr('r', baseR * scale)
    .attr('stroke-width', 4)
    .transition().duration(400)
    .attr('r', baseR)
    .attr('stroke-width', 2.5);

  g.select('.node-icon')
    .transition().duration(150)
    .attr('font-size', (20 * scale).toString())
    .transition().duration(300)
    .attr('font-size', '20');
}

export function resetNodeStyles() {
  nodes.forEach(n => {
    const g = d3.select(`.node-${n.id}`);
    g.select('.node-circle')
      .attr('stroke', n.color)
      .attr('r', 24)
      .attr('stroke-width', 2.5);
    g.select('.node-icon').attr('font-size', '20');
  });
}
