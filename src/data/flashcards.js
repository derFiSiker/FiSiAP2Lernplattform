export const categories = [
  {
    id: "gebiet-01",
    title: "Gebiet 01: Konzeption und Administration von IT-Systemen",
    subcategories: [
      {
        id: "01-1-it-systeme-planen-konfigurieren",
        title: "1.1 IT-Systeme für unterschiedliche Anforderungen planen und konfigurieren",
        description: "Planung und Konfiguration von IT-Systemen",
        completed: false
      },
      {
        id: "01-2-it-systeme-administrieren-betreiben",
        title: "1.2 IT-Systeme administrieren und betreiben",
        description: "Administration und Betrieb von IT-Systemen",
        completed: false
      },
      {
        id: "01-3-speicherloesungen-integrieren-verwalten",
        title: "1.3 Speicherlösungen integrieren und verwalten",
        description: "Integration und Verwaltung von Speicherlösungen",
        completed: false
      },
      {
        id: "01-4-programme-automatisierte-systemverwaltung",
        title: "1.4 Programme zur automatisierten Systemverwaltung erstellen",
        description: "Erstellung von Programmen zur automatisierten Systemverwaltung",
        completed: false
      }
    ]
  },
  {
    id: "gebiet-02",
    title: "Gebiet 02: Analyse und Entwicklung von Netzwerken",
    subcategories: [
      {
        id: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
        title: "2.1 Netzwerkprotokolle anwendungsbezogenen auswählen und einsetzen",
        description: "Auswahl und Einsatz von Netzwerkprotokollen",
        completed: false
      },
      {
        id: "02-2-netzwerkkomponenten-auswaehlen-konfigurieren",
        title: "2.2 Netzwerkkomponenten bedarfsgerecht auswählen und konfigurieren",
        description: "Auswahl und Konfiguration von Netzwerkkomponenten",
        completed: false
      },
      {
        id: "02-3-it-sicherheit-netzwerken-sicherstellen",
        title: "2.3 Die IT-Sicherheit in Netzwerken sicherstellen",
        description: "Sicherstellung der IT-Sicherheit in Netzwerken",
        completed: false
      },
      {
        id: "02-4-betrieb-verfuegbarkeit-netzwerken-ueberwachen",
        title: "2.4 Den Betrieb und die Verfügbarkeit von Netzwerken überwachen und gewährleisten",
        description: "Überwachung und Gewährleistung des Betriebs und der Verfügbarkeit von Netzwerken",
        completed: false
      }
    ]
  },
    {
        id: "zpa-01",
        title: "ZPA: Betreiben von IT-Systemen",
        subcategories: [
            {
                id: "zpa-01-basis",
                title: "Grundlagen und Konzepte",
                description: "Themen aus dem Bereich 'Betreiben von IT-Systemen' (ZPA-Katalog)",
                completed: false
            }
        ]
    },
    // ----------------- ZPA-02 -----------------
    {
        id: "zpa-02",
        title: "ZPA: Inbetriebnehmen von Speicherlösungen",
        subcategories: [
            { id: "zpa-02-1", title: "Technische und organisatorische Maßnahmen", description: "Maßnahmen zur physischen und softwaretechnischen Absicherung", completed: false },
            { id: "zpa-02-2", title: "Speicherlösungen auswählen", description: "NAS, SAN, iSCSI, SMB, NFS – passende Lösungen bedarfsgerecht auswählen", completed: false },
            { id: "zpa-02-3", title: "Implementierung von Speicherlösungen", description: "Installieren, konfigurieren und betriebsbereit machen", completed: false },
            { id: "zpa-02-4", title: "Daten zusammenführen und migrieren", description: "Heterogene Datenquellen zusammenführen, Migration planen", completed: false },
            { id: "zpa-02-5", title: "Sicherung, Backup und Restore", description: "Backupstrategien, Snapshots, Restore-Funktionalität sicherstellen", completed: false }
        ]
    },
    // ----------------- ZPA-03 -----------------
    {
        id: "zpa-03",
        title: "ZPA: Programmieren von Softwarelösungen",
        subcategories: [
            { id: "zpa-03-1", title: "Softwareanforderungen erfassen", description: "Anforderungen aufnehmen, Schnittstellen festlegen", completed: false },
            { id: "zpa-03-2", title: "Algorithmen und Pseudocode", description: "Algorithmen in verständlichem Pseudocode darstellen", completed: false },
            { id: "zpa-03-3", title: "Cyber-physische Systeme", description: "Sensoren, Aktoren, Bibliotheken, Zugriffsrhythmen", completed: false },
            { id: "zpa-03-4", title: "Automatisierung und Skripte", description: "Wiederkehrende Abläufe mit Skripten automatisieren", completed: false },
            { id: "zpa-03-5", title: "Qualitätssicherung und Tests", description: "Blackbox/Whitebox, Unit Tests, Print-Debugging, TDD", completed: false }
        ]
    },
    // ----------------- ZPA-04 -----------------
    {
        id: "zpa-04",
        title: "ZPA: Konzipieren und Realisieren von IT-Systemen",
        subcategories: [
            { id: "zpa-04-1", title: "Anforderungen an Systemkomponenten", description: "Clients, Storage, Appliance, Virtualisierung, OS, Anwendungen", completed: false },
            { id: "zpa-04-2", title: "Anforderungen an Netzwerke", description: "Bandbreite, Latenz, Verfügbarkeit, Medium, Sicherheit", completed: false },
            { id: "zpa-04-3", title: "Schichtenarchitektur und Sicherheitsziele", description: "2-Tier, 3-Tier, Multi-Tier, Vertraulichkeit, Authentizität, Integrität, Verfügbarkeit", completed: false },
            { id: "zpa-04-4", title: "Infrastruktur und Technik auswählen", description: "Cloud, On-Premises, Virtualisierung, Bare-Metal", completed: false },
            { id: "zpa-04-5", title: "Lifecycle, Versionierung, Tests", description: "Support, Updates, Versionskontrolle, Testplanung", completed: false }
        ]
    },
    // ----------------- ZPA-05 -----------------
    {
        id: "zpa-05",
        title: "ZPA: Installieren und Konfigurieren von Netzwerken",
        subcategories: [
            { id: "zpa-05-1", title: "Netzwerkprotokolle", description: "IPv4/IPv6, TCP/UDP, SSL/TLS, DNS, IMAP, SMTP, HTTPS, SSH", completed: false },
            { id: "zpa-05-2", title: "Topologien und Übertragungswege", description: "Drahtlos, Kupfer, Glasfaser, WAN-Anbindung, Standortvernetzung", completed: false },
            { id: "zpa-05-3", title: "Netzwerkkomponenten", description: "Router, Switches, Firewall, Accesspoints, Loadbalancer", completed: false },
            { id: "zpa-05-4", title: "Netzwerkdienste und Administration", description: "DNS, DHCP, Proxy, VLAN/QoS, Routing, NAT/PAT", completed: false },
            { id: "zpa-05-5", title: "Netzwerke analysieren und optimieren", description: "Funktions- und Belastungstest, Redundanz, Load-Balancing, Mesh", completed: false },
            { id: "zpa-05-6", title: "IT-Sicherheitsmaßnahmen in Netzwerken", description: "Firewall, IDS/IPS, Verschlüsselung, VPN, Monitoring, Zutrittskontrollen", completed: false }
        ]
    },
    // ----------------- ZPA-06 -----------------
    {
        id: "zpa-06",
        title: "ZPA: Administrieren von IT-Systemen",
        subcategories: [
            { id: "zpa-06-1", title: "Richtlinien und Vorgaben", description: "Nutzerordnung, Betriebsvereinbarungen, IT-Grundschutz, Berechtigungen", completed: false },
            { id: "zpa-06-2", title: "Lizenzmanagement", description: "Lizenzmodelle, Abos, Freeware, Open Source, Lizenzüberwachung", completed: false },
            { id: "zpa-06-3", title: "Berechtigungskonzepte und Authentifizierung", description: "User Accounts, ACLs, Domänen, SingleSignOn, MFA, Zertifikate", completed: false },
            { id: "zpa-06-4", title: "Updates, Sicherung und Monitoring", description: "Betriebssystem-/Software-Updates, Backupstrategien, Snapshots, Monitoring", completed: false },
            { id: "zpa-06-5", title: "Benutzeranfragen und Support", description: "Ticket-System, 1st/2nd/3rd-Level-Support, Schulungen, FAQs, Helpdesk", completed: false }
        ]
    }

];

export const flashcards = [
  // Gebiet 02: Analyse und Entwicklung von Netzwerken -> 2.1 Netzwerkprotokolle anwendungsbezogenen auswählen und einsetzen
  {
    id: "card-08-01",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "IPv4",
    back: "Internet Protocol Version 4. Verwendet 32-Bit-Adressen (ca. 4,3 Mrd. eindeutige IPs). Adressformat: vier Oktette (z.B. 192.168.178.31).",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-02",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "IPv6",
    back: "Internet Protocol Version 6. Verwendet 128-Bit-Adressen. Benötigt kein NAT. Hexadezimale Darstellung (z.B. 2001:0db8:85a3::8a2e:0370:7334).",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-03",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "TCP (Transmission Control Protocol)",
    back: "Verbindungsorientiertes Protokoll für zuverlässige Datenübertragung. Stellt sicher, dass Daten korrekt und in der richtigen Reihenfolge ankommen. (HTTP(S), FTP, E-Mail).",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-04",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "UDP (User Datagram Protocol)",
    back: "Verbindungsloses Protokoll für schnelle, aber unzuverlässige Datenübertragung. Schneller als TCP, da keine Handshakes/Fehlerkorrekturen. (Streaming, VoIP, DNS).",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-05",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "SSL/TLS",
    back: "Kryptografische Protokolle zur Verschlüsselung und Absicherung der Kommunikation zwischen Client und Server. TLS ist der Nachfolger von SSL und sicherer. (HTTPS).",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-06",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "OSI-Modell",
    back: "Open Systems Interconnection. Sieben Schichten, von physikalischer Übertragung bis zur Anwendung. Umfassendes theoretisches Modell.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-07",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "TCP/IP-Modell",
    back: "Vier Schichten, Grundlage der modernen Internetkommunikation. Praktischere und vereinfachte Version des OSI-Modells.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-08",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "DNS (Domain Name System)",
    back: "Übersetzt Domänennamen (z.B. www.example.com) in IP-Adressen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-09",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "IMAP (Internet Message Access Protocol)",
    back: "Protokoll zur Verwaltung von E-Mails auf einem Server.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-10",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "SMTP (Simple Mail Transfer Protocol)",
    back: "Wird zum Versenden von E-Mails verwendet.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-11",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "HTTPS (HyperText Transfer Protocol Secure)",
    back: "Gesicherte Version von HTTP, die SSL/TLS für die Verschlüsselung nutzt.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-12",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "SFTP (Secure File Transfer Protocol)",
    back: "Sichere Methode zur Übertragung von Dateien über SSH.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-08-13",
    category: "02-1-netzwerkprotokolle-auswaehlen-einsetzen",
    front: "SSH (Secure Shell)",
    back: "Sicheres Protokoll für den Fernzugriff auf Systeme.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },

  // Gebiet 02: Analyse und Entwicklung von Netzwerken -> 2.3 Die IT-Sicherheit in Netzwerken sicherstellen
  {
    id: "card-01-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Imageschaden",
    back: "Schäden am Ruf und der Glaubwürdigkeit eines Unternehmens durch IT-Sicherheitsvorfälle. Kann zu Vertrauensverlust bei Kunden, Partnern und der Öffentlichkeit führen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-01-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Wirtschaftlicher Schaden",
    back: "Finanzielle Verluste durch IT-Sicherheitsvorfälle, wie Betriebsausfälle, Wiederherstellungskosten, Bußgelder oder entgangene Geschäfte.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-01-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Datenverlust",
    back: "Verlust oder Zerstörung wichtiger Unternehmensdaten durch Cyberangriffe, technische Defekte oder menschliche Fehler. Kann zu Compliance-Verstößen führen.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-01-04",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "CIA-Triade",
    back: "Grundprinzipien der IT-Sicherheit: Confidentiality (Vertraulichkeit), Integrity (Integrität), Availability (Verfügbarkeit). Basis für Risikobeurteilung.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-02-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Datendiebstahl",
    back: "Unbefugter Zugriff auf und Entwendung von sensiblen Daten. Präventive Maßnahmen: Verschlüsselung, Zugriffskontrollen, Monitoring, Mitarbeiterschulungen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-02-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Ransomware",
    back: "Digitale Erpressung durch Verschlüsselung von Daten. Schutzmaßnahmen: regelmäßige Backups, Patch-Management, E-Mail-Sicherheit, Endpoint Protection.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-02-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Phishing",
    back: "Identitätsdiebstahl durch gefälschte E-Mails oder Websites. Schutz: Awareness-Training, E-Mail-Filter, Multi-Faktor-Authentifizierung, URL-Scanning.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-03-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Security by Design",
    back: "Sicherheitskonzept, bei dem IT-Sicherheit von Anfang an in die Entwicklung integriert wird, nicht nachträglich hinzugefügt. Unterstützt Anwender bei der Produktauswahl.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-03-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "IT-Grundschutzmodellierung",
    back: "Methodik des BSI zur objektiven Bewertung der IT-Sicherheit von Systemen. Bietet standardisierte Vorgehensweise und Maßnahmenkataloge.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-03-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Richtschnur für Entwickler",
    back: "Definierte Sicherheitskriterien und -standards, die Entwicklern als Leitfaden für sichere Softwareentwicklung dienen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Funktionale Anforderungen",
    back: "Spezifikation der gewünschten Funktionen und Leistungen eines IT-Sicherheitssystems. Beschreibt WAS das System können soll.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Qualitätsanforderungen",
    back: "Nicht-funktionale Anforderungen wie Performance, Verfügbarkeit, Skalierbarkeit und Benutzerfreundlichkeit von IT-Sicherheitslösungen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Risikoanalyse",
    back: "Systematische Bewertung von Bedrohungen, Schwachstellen und potenziellen Auswirkungen. Basis für Sicherheitsmaßnahmen und Investitionsentscheidungen.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-04",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Man-in-the-Middle-Angriff",
    back: "Angriff, bei dem sich ein Angreifer zwischen zwei kommunizierende Parteien schaltet und die Kommunikation abhört oder manipuliert.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-05",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "SQL-Injection",
    back: "Angriff auf Datenbanken durch Einschleusung von SQL-Code über Eingabefelder. Kann zu Datenverlust oder unbefugtem Zugriff führen.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-04-06",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "DDoS-Attack",
    back: "Distributed Denial of Service - Angriff zur Überlastung von Systemen durch koordinierte Anfragen von vielen Quellen. Ziel: Verfügbarkeit beeinträchtigen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-05-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Penetrations-Test",
    back: "Simulierter Cyberangriff auf ein System zur Identifikation von Sicherheitslücken. Wird von autorisierten Sicherheitsexperten durchgeführt.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-05-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Device Security Check",
    back: "Überprüfung der Sicherheitskonfiguration von Endgeräten wie Laptops, Smartphones oder IoT-Geräten auf Schwachstellen und Compliance.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-05-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Identity & Access Management (IAM)",
    back: "System zur Verwaltung digitaler Identitäten und Zugriffsrechte. Kontrolliert WER auf WELCHE Ressourcen zugreifen darf.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-05-04",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Schwachstellenanalyse",
    back: "Systematische Suche nach Sicherheitslücken in Software, Systemen oder Netzwerken. Basis für Patch-Management und Risikobewertung.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-06-01",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Zutrittskontrolle",
    back: "Physische Sicherheitsmaßnahmen zur Kontrolle des Zutritts zu Gebäuden und Räumen. Beispiele: Alarmanlage, Videoüberwachung, Besucherausweise.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-06-02",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Zugangskontrolle",
    back: "Kontrolle des Zugangs zu IT-Systemen und Anwendungen. Beispiele: Bildschirmschoner mit Passwort, biometrische Verfahren, Chipkarten.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-06-03",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Zugriffskontrolle",
    back: "Kontrolle des Zugriffs auf Daten und Funktionen. Beispiele: Verschlüsselung, sichere Löschung, User/Rollenkonzept, Log Management.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-06-04",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Compliance Reports",
    back: "Berichte zur Einhaltung gesetzlicher und regulatorischer Anforderungen. Dokumentieren die Wirksamkeit implementierter Sicherheitsmaßnahmen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-06-05",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Log Management",
    back: "Systematische Erfassung, Speicherung und Auswertung von Systemereignissen. Wichtig für Incident Response und Compliance-Nachweis.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-08",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Nutzerordnung",
    back: "Regelungen, die den Umgang der Nutzer mit den IT-Systemen und den darin gespeicherten Daten festlegen. Definiert Verhaltensweisen, Rechte und Pflichten der Nutzer.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-09",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Betriebsvereinbarungen",
    back: "Vereinbarungen zwischen Arbeitgeber und Mitarbeitern, die bestimmte Aspekte des Arbeitsverhältnisses regeln, z.B. Nutzung von IT-Ressourcen und Datensicherheit.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-10",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "IT-Grundschutzvorgaben (BSI)",
    back: "Standard des BSI zur Gewährleistung der IT-Sicherheit in Organisationen. Umfasst Empfehlungen zur systematischen Umsetzung von Sicherheitsmaßnahmen.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-11",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "IT-Sicherheitsrichtlinien",
    back: "Formalisierte Regelungen, die das Verhalten und die Verantwortlichkeiten der Mitarbeiter im Umgang mit IT-Systemen und Daten festlegen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-12",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Berechtigungsstufen, Rollen",
    back: "Definieren, welche Benutzer in einem IT-System welche Rechte und Zugriffslevel haben. Sicherstellung, dass nur berechtigte Personen Zugriff haben.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-13",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "BYOD (Bring Your Own Device)",
    back: "Praxis, bei der Mitarbeiter ihre eigenen Geräte für berufliche Zwecke im Unternehmen verwenden. Bringt Vorteile und Risiken mit sich.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-14",
    category: "02-3-it-sicherheit-netzwerken-sicherstellen",
    front: "Data Loss Prevention (DLP)",
    back: "Technologien und Strategien, die dazu dienen, den Verlust oder die unbefugte Weitergabe von Daten zu verhindern.",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },

  // Gebiet 01: Konzeption und Administration von IT-Systemen -> 1.3 Speicherlösungen integrieren und verwalten
  {
    id: "card-07-05",
    category: "01-3-speicherloesungen-integrieren-verwalten",
    front: "Deduplizierung (Speicherplatz)",
    back: "Ideal für Backups & doppelte Dateien. Vermeidet Mehrfachspeicherung.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-06",
    category: "01-3-speicherloesungen-integrieren-verwalten",
    front: "Komprimierung (Speicherplatz)",
    back: "Ideal für Text- & Log-Dateien. Reduziert Dateigröße durch effiziente Codierung.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-07",
    category: "01-3-speicherloesungen-integrieren-verwalten",
    front: "Revisionssichere Archivierung",
    back: "Gesetzeskonforme, unveränderbare und nachvollziehbare Speicherung von geschäftsrelevanten Daten (Rechnungen, Verträge, Buchhaltungsunterlagen).",
    difficulty: 3,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },

  // Gebiet 01: Konzeption und Administration von IT-Systemen -> 1.1 IT-Systeme für unterschiedliche Anforderungen planen und konfigurieren
  {
    id: "card-07-01",
    category: "01-1-it-systeme-planen-konfigurieren",
    front: "Skalierbarkeit (Cloud-Computing)",
    back: "Die Cloud-Umgebung passt sich je nach Bedarf an. Du kannst die Ressourcen dynamisch erhöhen oder verringern, ohne für ungenutzte Kapazitäten zu zahlen. Vertikale Skalierung: Ressourcenfunktionen erweitert/reduziert. Horizontale Skalierung: Anzahl der Ressourcen erhöht/verringert.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-02",
    category: "01-1-it-systeme-planen-konfigurieren",
    front: "Kostenreduktion (Cloud-Computing)",
    back: "Statt teurer Anschaffungskosten (CAPEX) gibt es ein Pay-as-you-go-Modell (OPEX). Ressourcen können dynamisch angepasst werden. Cloud-Anbieter übernehmen Betrieb, Sicherheit, Patches und Upgrades.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-03",
    category: "01-1-it-systeme-planen-konfigurieren",
    front: "Kostenkontrolle (Cloud-Computing)",
    back: "Du zahlst nur für das, was du wirklich nutzt, und kannst somit die Kosten flexibel an den tatsächlichen Bedarf anpassen.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
  {
    id: "card-07-04",
    category: "01-1-it-systeme-planen-konfigurieren",
    front: "Measured Services (Cloud-Computing)",
    back: "Der Cloud Provider erstellt die Rechnung anhand der gemessenen Nutzung der Ressourcen und nur für den Verbrauch wird das Kundenkonto belastet.",
    difficulty: 2,
    lastReviewed: null,
    reviewCount: 0,
    isMarked: false
  },
    { id: "zpa-01-004", category: "zpa-01-basis", front: "Peer-to-Peer vs. Client-Server", back: "P2P: alle gleichberechtigt, direkt verbunden. Client-Server: zentraler Server, Clients fragen Dienste ab.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },

    // ----------------- ZPA-02 Karten -----------------
    { id: "zpa-02-001", category: "zpa-02-1", front: "Physische Sicherheitsmaßnahmen für Speicher?", back: "Zutrittskontrollen, gesicherte Serverräume, Schutz vor Diebstahl und Feuer.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-02-002", category: "zpa-02-2", front: "Unterschied NAS vs. SAN?", back: "NAS: Datei-basiert, Netzwerkzugriff für Clients. SAN: Block-basiert, separates Hochgeschwindigkeitsnetz für Server.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-02-003", category: "zpa-02-3", front: "Implementierung von Speicherlösungen wichtig?", back: "Richtige Installation, Konfiguration, Sicherheitsrichtlinien einhalten, Test auf Verfügbarkeit.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-02-004", category: "zpa-02-4", front: "Daten aus unterschiedlichen Quellen zusammenführen?", back: "Datenformate prüfen, Kompatibilität sicherstellen, ggf. ETL-Prozesse oder Migrationstools nutzen.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-02-005", category: "zpa-02-5", front: "Backup-Strategien?", back: "Generationenprinzip, Vollbackup, inkrementelles Backup, Snapshots, Aufbewahrungsfristen beachten.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },

    // ----------------- ZPA-03 Karten -----------------
    { id: "zpa-03-001", category: "zpa-03-1", front: "Softwareanforderungen erfassen", back: "Anforderungen sammeln, Schnittstellen definieren, Ziele dokumentieren.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-03-002", category: "zpa-03-2", front: "Pseudocode nutzen", back: "Algorithmen verständlich darstellen, Syntaxfehler im Prüfungskontext erlaubt.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-03-003", category: "zpa-03-3", front: "CPS-Software", back: "Sensoren/Aktoren auswählen, Bibliotheken nutzen, Abfragerhythmus planen.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-03-004", category: "zpa-03-4", front: "Automatisierung mit Skripten", back: "Shell- oder Skriptprogrammierung, wiederkehrende Aufgaben automatisieren.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-03-005", category: "zpa-03-5", front: "Qualitätssicherung und Tests", back: "Blackbox-/Whitebox-Tests, Unit-Tests, TDD, Print-Debugging.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },

    // ----------------- ZPA-04 Karten -----------------
    { id: "zpa-04-001", category: "zpa-04-1", front: "Systemkomponenten", back: "Clients, Storage, Appliance, Virtualisierung, Betriebssysteme, Anwendungen.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-04-002", category: "zpa-04-2", front: "Netzwerkanforderungen", back: "Bandbreite, Latenz, Verfügbarkeit, Übertragungsmedium, Sicherheit.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-04-003", category: "zpa-04-3", front: "Schichtenarchitektur & Sicherheitsziele", back: "2-/3-/Multi-Tier, Vertraulichkeit, Authentizität, Integrität, Verfügbarkeit.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },

    // ----------------- ZPA-05 Karten -----------------
    { id: "zpa-05-001", category: "zpa-05-1", front: "Netzwerkprotokolle", back: "IPv4/IPv6, TCP/UDP, SSL/TLS, DNS, IMAP, SMTP, HTTPS, SSH.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-05-002", category: "zpa-05-2", front: "Topologien", back: "Drahtlos, Kupfer, Glasfaser, WAN, Standortvernetzung.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-05-003", category: "zpa-05-3", front: "Netzwerkkomponenten", back: "Router, Switches, Firewall, Accesspoints, Loadbalancer.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },

    // ----------------- ZPA-06 Karten -----------------
    { id: "zpa-06-001", category: "zpa-06-1", front: "Richtlinien und Vorgaben", back: "Nutzerordnung, Betriebsvereinbarungen, IT-Grundschutz, Berechtigungen.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-06-002", category: "zpa-06-2", front: "Lizenzmanagement", back: "Abos, Kaufmodell, Freeware, Open Source, Lizenzüberwachung, Monitoring.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false },
    { id: "zpa-06-003", category: "zpa-06-3", front: "Berechtigung & Authentifizierung", back: "User Accounts, ACLs, Domänen, SSO, MFA, Zertifikate.", difficulty: 2, lastReviewed: null, reviewCount: 0, isMarked: false }
];

export const getCardsByCategory = (categoryId) => {
  return flashcards.filter(card => card.category === categoryId);
};

export const getCategoryById = (categoryId) => {
  // First, check top-level categories
  for (const category of categories) {
    if (category.id === categoryId) {
      return category;
    }
    // Then, check subcategories
    if (category.subcategories) {
      for (const subcategory of category.subcategories) {
        if (subcategory.id === categoryId) {
          return subcategory;
        }
      }
    }
  }
  return null;
};

