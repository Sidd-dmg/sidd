/* ==========================================================================
   SIDDHARTH BORGAVE — PORTFOLIO CONTENT (Edit everything here)
   ========================================================================== */
window.SITE_DATA = {
  profile: {
    name: "Siddharth Borgave",
    role: "Network & Embedded Firmware Engineer",
    company: "Vertiv Energy",
    location: "Pune, India",
    email: "borgavesiddharth@gmail.com",
    phone: "+91 83291 07542",
    phoneHref: "tel:+918329107542",
    github: "https://github.com/Sidd-dmg",
    linkedin: "https://www.linkedin.com/in/siddharth-borgave-537323213",
    resume: "Siddharth_Borgave_Resume.pdf",
    subhead:
      "Part engineer, part problem-solver, always a builder. I work with embedded systems, networks, and automation, driven by the itch to understand what's happening beneath the surface."
  },

  /* Scroll-illuminated statement (lights up word-by-word on mobile & desktop) */
  statement: [
    { w: "I" }, { w: "like" }, { w: "the" }, { w: "layer" }, { w: "where" },
    { w: "embedded", c: "signal" }, { w: "firmware", c: "signal" },
    { w: "meets" }, { w: "real", c: "steel" }, { w: "networks.", c: "steel" },
    { w: "I" }, { w: "build,", c: "plum" }, { w: "break,", c: "plum" },
    { w: "debug,", c: "plum" }, { w: "and" }, { w: "connect" },
    { w: "things. Turning" }, { w: "complex" }, { w: "problems" }, { w: "into" },
    { w: "working", c: "pine" }, { w: "systems.", c: "pine" }
  ],

  /* Hero box: errors I got stuck on, and what the log said once fixed.
     Start the most important line with "!": it gets the colour, and it is
     the only log line shown on phones. */
  benchHeading: {
    stuck: "Errors that once took me hours to solve",
    solved: "Don't take much time anymore"
  },
  benchModes: [
    {
      id: "dot1x",
      label: "802.1X",
      title: "The port that wouldn't authenticate",
      stuck: [
        "eap_peap: ERROR: TLS Alert read:fatal:unknown CA",
        "!Login incorrect (eap_peap: TLS Alert read:fatal:unknown CA)",
        "Sent Access-Reject"
      ],
      stuckNote: "The username and password were right, so I kept checking the wrong thing.",
      solved: [
        "Login OK: [labuser]",
        "Sent Access-Accept",
        "!eth0: CTRL-EVENT-EAP-SUCCESS EAP authentication completed successfully"
      ],
      solvedNote: "The client didn't trust the CA that signed the RADIUS certificate. I installed it on the client."
    },
    {
      id: "syslog",
      label: "Syslog",
      title: "TLS connected, but no logs arrived",
      stuck: [
        "$ tail -f /var/log/remote/ups.log",
        "(nothing)",
        "!rsyslogd: peer name not authorized - not permitted to talk to it"
      ],
      stuckNote: "Plain UDP worked. Only the TLS listener refused the sender.",
      solved: [
        "$ logger -p daemon.warning \"test over tls\"",
        "$ tail -f /var/log/remote/ups.log",
        "!Nov 12 16:42:07 lab-client daemon: test over tls"
      ],
      solvedNote: "The name in the certificate didn't match PermittedPeer in the rsyslog config."
    },
    {
      id: "esp32",
      label: "ESP32",
      title: "The board that kept rebooting",
      stuck: [
        "!***ERROR*** A stack overflow in task sensor_task has been detected.",
        "Rebooting...",
        "rst:0xc (SW_CPU_RESET)"
      ],
      stuckNote: "It ran fine until the sensor task started formatting MQTT messages.",
      solved: [
        "I (5320) sensor_task: published, free stack 1412",
        "I (10320) sensor_task: published, free stack 1412",
        "!I (3600320) sensor_task: published, free stack 1412"
      ],
      solvedNote: "The task stack was too small. I gave it more room and logged the free stack to be sure."
    },
    {
      id: "docker",
      label: "Docker",
      title: "The DNS container that wouldn't start",
      stuck: [
        "$ docker compose up -d",
        "Error response from daemon: failed to bind host port",
        "!0.0.0.0:53: bind: address already in use"
      ],
      stuckNote: "No other container was using port 53, which is why it made no sense.",
      solved: [
        "$ docker compose up -d",
        "Container lab-dns  Started",
        "!$ dig @127.0.0.1 lab.local +short  →  10.20.0.10"
      ],
      solvedNote: "systemd-resolved was already sitting on port 53. Turning off its stub listener freed it."
    }
  ],

  experience: [
    {
      id: "vertiv",
      company: "Vertiv Energy Pvt. Ltd.",
      role: "Associate Engineer, Firmware",
      period: "Aug 2025 – Present",
      location: "Pune, MH",
      tag: "Enterprise Firmware & Networking",
      highlights: [
        "Test network monitoring cards for data-center UPS systems across functional, integration, and regression firmware suites, upgrade/rollback paths, and UART serial logs.",
        "Set up IEEE 802.1X port-based NAC labs (supplicant, switch authenticator, RADIUS server) to validate credential and certificate-based port authentication.",
        "Configured remote Syslog servers (rsyslog over UDP/TCP/TLS) to verify log forwarding, severity filtering, and event delivery under normal and fault states.",
        "Validate SNMP v1/v2c/v3, Modbus TCP/RTU, and BACnet/IP interoperability alongside TACACS+, RADIUS, LDAP, and Windows Server Active Directory labs.",
        "Packaged the AAA, DHCP, and DNS lab into Docker Compose on my own time; adopted by the engineering team as a shared internal tool."
      ]
    },
    {
      id: "yoobee",
      company: "Yoobee Tech",
      role: "Co-Founder & Systems Engineer",
      period: "Apr 2024 – Jun 2025",
      location: "Pune, MH",
      tag: "IoT Startup · Hardware to Cloud",
      highlights: [
        "Built a cloud-connected IoT automation platform for Kryzen Biotech using ESP32 nodes publishing sensor telemetry over MQTT to a monitoring and control dashboard.",
        "Wrote firmware for ESP32-H2 in ESP-IDF / FreeRTOS (tasks, queues, I2C/UART/GPIO drivers, OTA updates) running Matter over Thread on an IPv6 mesh linked to Home Assistant Cloud.",
        "Designed ESP32S3 gateways, Zigbee coordinators, wireless sensor nodes, and touchscreen interfaces.",
        "Set up a Zigbee network supporting up to 16 sensor nodes, monitoring temperature, humidity, battery levels, and signal quality.",
        "Developed communication between controllers using custom UART protocols, CRC checks, acknowledgements, and MQTT.",
        "Built a touchscreen interface using LVGL for live monitoring and control, along with OTA updates, configuration storage, and offline event logging."
      ]
    }
  ],

  projects: [
    {
      id: "ble-pos",
      year: "2024",
      category: "RF & Embedded",
      title: "Indoor Multi-Floor Positioning System",
      summary:
        "GPS-free indoor tracker built with ESP32 BLE beacons and RSSI trilateration across floors, streaming live coordinates over MQTT to a Python dashboard.",
      architecture:
        "ESP32 BLE anchors broadcast calibrated RSSI frames -> edge node applies Kalman filtering to smooth multipath noise -> MQTT broker pushes real-time X/Y/Floor estimates to a Python UI.",
      stack: ["ESP32", "BLE", "RSSI Trilateration", "Kalman Filter", "MQTT", "Python"],
      visual: "radar"
    },
    {
      id: "jalashray",
      year: "2023",
      category: "IoT Telemetry",
      title: "Jalashray — Smart Hydroponics Platform",
      summary:
        "Automated pH, EC, temperature, and humidity monitoring with remote nutrient dosing and grow-light scheduling.",
      architecture:
        "ESP32 sensor nodes sample analog/I2C probes -> publish telemetry over MQTT -> Python backend exposes a REST API with threshold alerting and actuator schedules.",
      stack: ["ESP32", "MQTT", "REST API", "Python", "Sensors"],
      visual: "wave"
    },
    {
      id: "campus-power",
      year: "2022",
      category: "Energy Analytics",
      title: "Campus Power Monitoring & Analytics",
      summary:
        "Always-on power monitoring across campus solar and MSEB grid feeds using a Raspberry Pi 4B and CT sensors.",
      architecture:
        "Non-invasive CT clamps feed Raspberry Pi 4B ADC pipeline -> continuous Python time-series logging -> load-curve analytics highlighting peak-hour waste.",
      stack: ["Raspberry Pi 4B", "CT Sensors", "Python", "Time-Series"],
      visual: "bars"
    }
  ],

  skills: [
    {
      group: "Networking & Protocols",
      code: "NET",
      items: ["TCP/IP", "IPv4 / IPv6", "CIDR & VLANs", "DHCP / DNS / NTP", "Remote Syslog", "SNMP v1/v2c/v3", "Modbus TCP/RTU", "BACnet/IP", "MQTT / CoAP", "Matter / Thread / Zigbee", "Wireshark / tcpdump"]
    },
    {
      group: "Embedded & Firmware",
      code: "FW",
      items: ["C / C++", "ESP32 / ESP32-H2", "Raspberry Pi", "ESP-IDF", "FreeRTOS", "UART / I2C / SPI / GPIO", "Serial Console Debug", "OTA Updates", "PCB Prototyping"]
    },
    {
      group: "Security, AAA & Access",
      code: "SEC",
      items: ["IEEE 802.1X (NAC)", "RADIUS", "TACACS+", "LDAP", "Active Directory", "Group Policy", "RBAC", "TLS / X.509 Certs"]
    },
    {
      group: "Linux, Infra & Scripting",
      code: "INFRA",
      items: ["Ubuntu / Debian", "Docker & Compose", "Python", "Bash", "SQL", "Git / GitHub", "REST APIs", "Cisco Packet Tracer"]
    }
  ],

  education: [
    {
      degree: "B.E. Electronics & Telecommunications",
      school: "PCCOER, Pune",
      years: "2021 – 2025",
      gpa: "GPA 8.4 / 10",
      notes: "Computer Networks, Network Security, Wireless Communications, Signal Processing, Microelectronics."
    },
    {
      degree: "B.S. Data Science & Programming",
      school: "IIT Madras",
      years: "2023 – 2027",
      gpa: "GPA 7.76 / 10",
      notes: "Operating Systems, Algorithms, Software Engineering, Database Management, Data Analysis, AI."
    }
  ],

  beyond: [
    {
      title: "TEDx PCCOER",
      role: "Core Committee · 2024 & 2025",
      desc: "Coordinated speakers, AV, and live event operations across two back-to-back TEDx editions."
    },
    {
      title: "Firodia Karandak",
      role: "Music · 2024 – 2025",
      desc: "Composed and performed the live score for a stage production with a 10-person music ensemble."
    },
    {
      title: "Metavers",
      role: "Keyboardist · 2017 – Present",
      desc: "Running a 7-member band; No recent performance though. Please give us GIGS!"
    }
  ]
};
