/* ===========================================================
   MD Muttakin — Portfolio interactions
   =========================================================== */
(function () {
  'use strict';

  /* ---------- Year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Typing effect ---------- */
  var roles = [
    'IT Support Specialist',
    'Networking Foundation (Cisco IOS)',
    'Linux & Server Administration',
    'Security Lab Enthusiast',
    'Trainee IT Support — Open to Work'
  ];
  var typedEl = document.getElementById('typed');
  var rIdx = 0, cIdx = 0, deleting = false;
  function type() {
    if (!typedEl) return;
    var word = roles[rIdx];
    typedEl.textContent = word.substring(0, cIdx);
    if (!deleting && cIdx < word.length) {
      cIdx++; setTimeout(type, 70);
    } else if (!deleting && cIdx === word.length) {
      deleting = true; setTimeout(type, 1600);
    } else if (deleting && cIdx > 0) {
      cIdx--; setTimeout(type, 35);
    } else {
      deleting = false; rIdx = (rIdx + 1) % roles.length; setTimeout(type, 400);
    }
  }
  type();

  /* ---------- Nav scroll + mobile menu ---------- */
  var nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  toggle.addEventListener('click', function () {
    links.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.classList.remove('open');
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  /* ---------- Skills data ---------- */
  var skills = [
    { icon: '[ net ]', title: 'Networking', tags: ['VLAN', 'Inter-VLAN Routing', 'Trunking', 'OSPF', 'EIGRP', 'RIP', 'IPv4 Subnetting & VLSM', 'DHCP & Relay', 'DNS', 'NAT/PAT', 'ACLs', 'TCP/IP & OSI', 'Cisco IOS CLI', 'Port Security', 'DHCP Snooping', 'BPDU Guard', 'SNMPv3', 'Syslog', 'WireGuard VPN'] },
    { icon: '[ sup ]', title: 'IT Support', tags: ['Hardware Troubleshooting', 'Windows 10/11', 'Linux', 'OS Installation', 'Network Connectivity', 'LAN Setup', 'Printer & Peripherals', 'User & Permission Mgmt', 'Remote Access (SSH)', 'MS Office'] },
    { icon: '[ sec ]', title: 'Cybersecurity', tags: ['Suricata IDS', 'Nmap', 'Wireshark', 'tcpdump', 'UFW', 'nftables', 'System Hardening', 'Access Control', 'Threats & Vulnerabilities'] },
    { icon: '[ lnx ]', title: 'Linux & Virtualization', tags: ['Ubuntu Server', 'Kali Linux', 'VMware', 'VirtualBox', 'BIND9 DNS', 'Kea DHCP', 'Nginx', 'rsyslog', 'CLI Admin', 'ssh / netstat / nslookup'] },
    { icon: '[ ops ]', title: 'Automation & Monitoring', tags: ['Ansible', 'Python', 'Bash', 'LibreNMS', 'Zabbix', 'Grafana', 'NetBox (IPAM)'] },
    { icon: '[ dev ]', title: 'Programming & Tools', tags: ['Python', 'C#', 'C++', 'SQL (MySQL/SQL Server)', 'HTML', 'Cisco Packet Tracer', 'Git & GitHub', 'VS Code'] }
  ];
  var sg = document.getElementById('skillsGrid');
  if (sg) {
    skills.forEach(function (s, i) {
      var card = document.createElement('div');
      card.className = 'skill-card reveal';
      card.style.transitionDelay = (i * 0.05) + 's';
      card.innerHTML = '<h3><span class="ic">' + s.icon + '</span>' + s.title + '</h3>' +
        '<div class="skill-tags">' + s.tags.map(function (t) { return '<span class="skill-tag">' + t + '</span>'; }).join('') + '</div>';
      sg.appendChild(card);
      io.observe(card);
    });
  }

  /* ---------- Projects data ---------- */
  var projects = [
    {
      icon: '🌐',
      title: 'Enterprise Network Infrastructure (Cisco & Linux)',
      desc: 'Two-site network (HQ + branch): 7 VLANs, OSPF over the WAN, central DHCP/DNS via relay and Linux services. Secured with ACLs, SSH-only access, port security, DHCP snooping, SNMPv3, host firewall and WireGuard VPN; backups automated with Ansible and monitored with LibreNMS/Zabbix/Grafana.',
      tags: ['Cisco IOS', 'OSPF', 'Ubuntu Server', 'Ansible', 'Zabbix', 'NetBox'],
      repo: 'https://github.com/muttakin210/Enterprise-Network-Infrastructure-Cisco-Linux'
    },
    {
      icon: '🛡️',
      title: 'SecureHome SOC: Attack & Detection Lab',
      desc: 'Isolated virtual lab (Kali attacker, vulnerable target) to practise attacking, detecting and defending a network. Ran recon, SYN scans and SSH brute-force; Suricata IDS detected and alerted via fast.log / eve.json. Hardened with nftables and analysed attacks in Wireshark.',
      tags: ['VirtualBox', 'Kali Linux', 'Suricata IDS', 'nftables', 'Nmap', 'Wireshark'],
      repo: 'https://github.com/muttakin210/securehome-soc'
    },
    {
      icon: '🏦',
      title: 'Multi-Branch Bank Enterprise Network',
      desc: 'Cisco Packet Tracer bank network: dual-ISP NAT failover, dual multilayer core (VTP / RPVST+ / EtherChannel), two DC server farms and three dual-homed branches with VLSM Staff/ATM/Guest VLANs, multi-area OSPF and extended-ACL security.',
      tags: ['Packet Tracer', 'VTP', 'RPVST+', 'OSPF', 'VLSM', 'ACLs'],
      repo: 'https://github.com/muttakin210/multi-branch-bank-network'
    },
    {
      icon: '🖧',
      title: 'Enterprise Network Design (Dual-ISP)',
      desc: 'Enterprise design (Packet Tracer-ready): dual-ISP BGP edge, multi-area OSPF, HSRP, RPVST+/EtherChannel, GRE-over-IPsec branch VPN, plus Netmiko / Ansible / NAPALM automation.',
      tags: ['BGP', 'OSPF', 'HSRP', 'GRE/IPsec', 'Netmiko', 'NAPALM'],
      repo: 'https://github.com/muttakin210/enterprise-network-design'
    },
    {
      icon: '🎓',
      title: 'Student Management System',
      desc: 'Desktop application for student registration, attendance and results with full CRUD on SQL Server and role-based login.',
      tags: ['C#', '.NET', 'SQL Server'],
      repo: 'https://github.com/muttakin210'
    },
    {
      icon: '🧩',
      title: 'Other Builds',
      desc: '2D Maze Game (C++) and a responsive service website built with HTML5, CSS3 and JavaScript — fundamentals of logic, rendering and front-end delivery.',
      tags: ['C++', 'HTML5', 'CSS3', 'JavaScript'],
      repo: 'https://github.com/muttakin210'
    }
  ];
  var pg = document.getElementById('projectsGrid');
  if (pg) {
    projects.forEach(function (p, i) {
      var card = document.createElement('article');
      card.className = 'project-card reveal';
      card.style.transitionDelay = (i * 0.05) + 's';
      card.innerHTML =
        '<div class="project-card__top">' +
          '<span class="project-card__icon">' + p.icon + '</span>' +
          '<div class="project-card__links"><a href="' + p.repo + '" target="_blank" rel="noopener">GitHub ↗</a></div>' +
        '</div>' +
        '<h3>' + p.title + '</h3>' +
        '<p>' + p.desc + '</p>' +
        '<div class="project-card__tags">' + p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>';
      pg.appendChild(card);
      io.observe(card);
    });
  }

  /* ---------- GitHub language bars ---------- */
  var langs = [
    { name: 'Python', pct: 27 },
    { name: 'CSS', pct: 20 },
    { name: 'HTML', pct: 13 },
    { name: 'Jupyter Notebook', pct: 13 },
    { name: 'Shell', pct: 13 },
    { name: 'JavaScript', pct: 7 },
    { name: 'PHP', pct: 7 }
  ];
  var lg = document.getElementById('ghLangs');
  if (lg) {
    langs.forEach(function (l) {
      var row = document.createElement('div');
      row.className = 'gh-lang';
      row.innerHTML =
        '<div class="gh-lang__top"><span class="gh-lang__name">' + l.name + '</span>' +
        '<span class="gh-lang__pct">' + l.pct + '%</span></div>' +
        '<div class="gh-lang__track"><div class="gh-lang__fill" style="--pct:' + l.pct + '%"></div></div>';
      lg.appendChild(row);
    });
  }

  /* ---------- Animated stat counters ---------- */
  var statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var target = parseInt(el.getAttribute('data-count'), 10) || 0;
      var dur = 1200, start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      statObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.gh-stat__num').forEach(function (el) { statObserver.observe(el); });

  /* ===========================================================
     Animated network / cyber background
     Nodes connected by links, with data "packets" travelling
     along the links. Respects reduced-motion.
     =========================================================== */
  var canvas = document.getElementById('bg-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ctx = canvas.getContext('2d');
  var W, H, nodes = [], packets = [], mouse = { x: -999, y: -999 };
  var ACCENT = 'rgba(100, 255, 218, ';
  var BLUE = 'rgba(0, 184, 255, ';

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    var count = Math.min(80, Math.floor((W * H) / 16000));
    nodes = [];
    for (var i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8
      });
    }
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });

  var LINK_DIST = 130;

  function maybeSpawnPacket(a, b) {
    if (Math.random() < 0.004 && packets.length < 40) {
      packets.push({ a: a, b: b, t: 0, speed: 0.01 + Math.random() * 0.02 });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // update + draw nodes
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;

      // mouse repel (subtle)
      var dxm = n.x - mouse.x, dym = n.y - mouse.y;
      var dm = Math.sqrt(dxm * dxm + dym * dym);
      if (dm < 120 && dm > 0) {
        n.x += (dxm / dm) * (120 - dm) * 0.012;
        n.y += (dym / dm) * (120 - dm) * 0.012;
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = ACCENT + '0.8)';
      ctx.fill();
    }

    // links
    for (var a = 0; a < nodes.length; a++) {
      for (var b = a + 1; b < nodes.length; b++) {
        var dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < LINK_DIST) {
          var op = (1 - d / LINK_DIST) * 0.25;
          ctx.strokeStyle = ACCENT + op + ')';
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(nodes[a].x, nodes[a].y);
          ctx.lineTo(nodes[b].x, nodes[b].y);
          ctx.stroke();
          maybeSpawnPacket(nodes[a], nodes[b]);
        }
      }
    }

    // packets travelling along links
    for (var p = packets.length - 1; p >= 0; p--) {
      var pk = packets[p];
      pk.t += pk.speed;
      if (pk.t >= 1) { packets.splice(p, 1); continue; }
      var px = pk.a.x + (pk.b.x - pk.a.x) * pk.t;
      var py = pk.a.y + (pk.b.y - pk.a.y) * pk.t;
      ctx.beginPath();
      ctx.arc(px, py, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = BLUE + '0.95)';
      ctx.shadowColor = BLUE + '0.9)';
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(draw);
  }
  draw();
})();
