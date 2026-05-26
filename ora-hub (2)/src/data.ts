import { 
  LearningPath, 
  BlogArticle, 
  DbaScript, 
  InterviewQuestion, 
  TroubleshootingScenario, 
  DownloadMaterial, 
  CertificationTrack,
  ForumPost
} from './types';

import founderPhoto from './assets/images/founder-photo.jpg';

export const FOUNDER_INFO = {
  name: "Nagendrababu Guda",
  photo: founderPhoto,
  role: "Founder & Principal Oracle Architect",
  journey: [
    "Over 10+ years of enterprise database administration experience across massive scales.",
    "Specialized in Oracle Autonomous Databases, Exadata Cloud@Customer, RAC Clustering, GoldenGate real-time replication, and multi-region Disaster Recovery systems.",
    "Committed to bringing top-notch, production-tested resources to Oracle professionals worldwide, bridging academic theory and actual severe production scenarios."
  ],
  mission: "To eliminate the friction of mastering high-end database orchestration. ORA HUB serves as a digital flight simulator for DBAs: providing the scripts, architectural models, and diagnostic frameworks needed to confidently manage mission-critical systems.",
  linkedIn: "https://www.linkedin.com/in/nagendrababu-guda-758416227/",
  email: "nagendraji.dba@gmail.com"
};

export const CERTIFICATIONS: CertificationTrack[] = [
  {
    id: "cert_oca",
    code: "1Z0-082",
    title: "Oracle Database Administration I",
    difficulty: "Associate",
    description: "Validates a solid foundation in architectural features, SQL, PL/SQL compilation, database components installation, storage tier allocation, and tablespace management.",
    examDetails: "Duration: 120 Mins | Passing Score: 60% | Exam Format: 75 Multiple Choice Questions",
    modules: ["SQL Programming", "Administering Users & Roles", "Control & Redo Log Optimization", "Undo Retention Configuration"]
  },
  {
    id: "cert_ocp",
    code: "1Z0-083",
    title: "Oracle Database Administration II",
    difficulty: "Professional",
    description: "Advanced certification covering backup and recovery architectures, RMAN recovery catalog strategy, Multitenant Container-Pluggable environments, RAC setup, and comprehensive performance tuning diagnostics.",
    examDetails: "Duration: 140 Mins | Passing Score: 57% | Exam Format: 85 Scenario-Based MCQ Questions",
    modules: ["Multitenant Architecture", "RMAN Recovery Catalogs", "Active Data Guard Redo Shipping", "AWR & ADDM Diagnostic Engine"]
  },
  {
    id: "cert_oci_dba",
    code: "1Z0-1093",
    title: "Oracle Cloud Database Services Specialist",
    difficulty: "Cloud Professional",
    description: "Validates competence in provisioning, patching, scaling, configuring, and maintaining Oracle Database services, Exadata Cloud Services, and Oracle Autonomous tier on OCI Infrastructure.",
    examDetails: "Duration: 90 Mins | Passing Score: 65% | Exam Format: 55 High-Fidelity Solutions Architecture Queries",
    modules: ["OCI DB Systems Provisioning", "Exadata Architecture on OCI", "Plugging to Cloud Services", "Cloud Storage Volume Performance"]
  }
];

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "path_beginner",
    title: "Beginner DBA Core Roadmaps",
    difficulty: "Beginner",
    description: "Master Oracle architectural mechanics, install base environments, provision fundamental table spaces, model schemas with normalized SQL, and grant roles securely.",
    duration: "18 Hours",
    modulesCount: 4,
    progress: 0,
    badgeName: "Junior DBA Practitioner",
    iconName: "Database",
    modules: [
      {
        id: "beg_mod1",
        title: "Oracle Database Architecture Foundations",
        description: "Demystify SGA (System Global Area) structures including Database Buffer Cache, Shared Pool, Redo Log Buffer, and mandatory background processors like DBWR, LGWR, CKPT, and SMON.",
        duration: "4h 30m",
        xpValue: 100,
        labs: [
          "Connect to SQL*Plus through OS-authentication",
          "Inspect SGA allocated pools inside V$SGASTAT",
          "Trace the background execution of the LGWR log writer process"
        ],
        downloadablePdf: {
          title: "SGA vs PGA Memory Allocation Cheat Sheet",
          fileSize: "2.4 MB",
          url: "#"
        },
        quiz: [
          {
            id: "beg_q1",
            question: "Which SGA area caches recently parsed SQL statements, execution plans, and data dictionary definitions?",
            options: ["Database Buffer Cache", "Shared Pool", "Redo Log Buffer", "Large Pool"],
            correctAnswerIndex: 1,
            explanation: "The Shared Pool consists of the Library Cache (parsing trees and execution plans) and the Row Cache (data dictionary descriptors) to prevent raw parsing overhead."
          },
          {
            id: "beg_q2",
            question: "Which background process is primarily responsible for performing database checkpoints and writing file headers?",
            options: ["DBWn", "LGWR", "CKPT", "SMON"],
            correctAnswerIndex: 2,
            explanation: "The Checkpoint (CKPT) process updates data file headers and control files, signalling DBWn to flush dirty blocks, reducing eventual crash recovery intervals."
          }
        ]
      },
      {
        id: "beg_mod2",
        title: "SQL Fundamentals & Schema Layouts",
        description: "Optimize transactional SELECT, JOIN, aggregation operations, construct functional indexes, constraints, and sequences.",
        duration: "5 Hours",
        xpValue: 120,
        labs: [
          "Demonstrate non-equijoins and hierarchical connect-by queries",
          "Implement composite primary key constraints with cascade options",
          "Perform logical data validation using standard analytical window functions"
        ],
        downloadablePdf: {
          title: "Oracle Analytical Functions Quick Reference",
          fileSize: "1.8 MB",
          url: "#"
        },
        quiz: [
          {
            id: "beg_q3",
            question: "Which SQL analytical function is optimized for calculating moving sequence statistics without grouping rowsets?",
            options: ["DENSE_RANK()", "LAG()", "SUM() OVER (ORDER BY ...)", "ROW_NUMBER()"],
            correctAnswerIndex: 2,
            explanation: "Specifying an aggregate like SUM() with an analytical OVER clause calculates cumulative runnings values without grouping rows."
          }
        ]
      },
      {
        id: "beg_mod3",
        title: "Physical Storage & Tablespace Management",
        description: "Configure standard datafiles, auto-extend settings, temporaries, UNDO data storage, and table logical mapping structures.",
        duration: "4 Hours",
        xpValue: 100,
        labs: [
          "Create locally-managed autoallocate tablespaces",
          "Configure temporary tablespace groups for large parallel aggregations",
          "Analyze undo block consumption and adjust retention periods dynamically"
        ],
        quiz: [
          {
            id: "beg_q4",
            question: "What parameter controls the block duration Oracle attempts to retain read-consistent images for running queries?",
            options: ["UNDO_RETENTION", "UNDO_MANAGEMENT", "DB_CREATE_FILE_DEST", "FILESYSTEMIO_OPTIONS"],
            correctAnswerIndex: 0,
            explanation: "UNDO_RETENTION specifies in seconds how long committed transaction data is preserved within undo segments before overwrite."
          }
        ]
      },
      {
        id: "beg_mod4",
        title: "Security, Privileges, Profiles, and Roles",
        description: "Limit resource utilization using Oracle Profiles, establish secure user accounts, assign system/object level permissions, and manage database roles efficiently.",
        duration: "4h 30m",
        xpValue: 110,
        labs: [
          "Construct profiles bounding CPU per session and idle limits",
          "Impose dynamic audit logging configurations on critical financial tables"
        ]
      }
    ]
  },
  {
    id: "path_intermediate",
    title: "Intermediate DBA Core Roadmaps",
    difficulty: "Intermediate",
    description: "Write transactional PL/SQL triggers, validate database logical backup strategy with Data Pump, automate complete physical backups with RMAN, and utilize ASM.",
    duration: "25 Hours",
    modulesCount: 4,
    progress: 0,
    badgeName: "Oracle Core DBA Professional",
    iconName: "FileCode",
    modules: [
      {
        id: "int_mod1",
        title: "PL/SQL Programming & Code Tuning",
        description: "Construct advanced cursors, write dynamic SQL securely to stop injection, configure autonomous transactions, and build optimal custom PL/SQL packages.",
        duration: "6 Hours",
        xpValue: 150,
        labs: [
          "Write dynamic execute-immediate expressions with bind variables",
          "Create dynamic audit triggers with autonomous transaction pragmas",
          "Implement high-performance BULK COLLECT expressions with FORALL"
        ],
        quiz: [
          {
            id: "int_q1",
            question: "Which PL/SQL block pragma isolates database modifications from committing parent transaction boundaries?",
            options: ["PRAGMA EXCEPTION_INIT", "PRAGMA AUTONOMOUS_TRANSACTION", "PRAGMA RESTRICT_REFERENCES", "PRAGMA SERIALLY_REUSABLE"],
            correctAnswerIndex: 1,
            explanation: "PRAGMA AUTONOMOUS_TRANSACTION instructs the PL/SQL compiler to establish an independent rollback/commit transaction boundary."
          }
        ]
      },
      {
        id: "int_mod2",
        title: "RMAN - Professional Backup & Recovery",
        description: "Configure incremental physical backup routines, set backup retention redundancy, configure catalog databases, and test complete recovery disaster drills.",
        duration: "7 Hours",
        xpValue: 180,
        labs: [
          "Run RMAN backup validation to audit database block corruption",
          "Simulate critical SYSTEM datafile loss and perform complete recovery",
          "Configure fast recovery area sizing and retention policies"
        ],
        downloadablePdf: {
          title: "Production RMAN Backups Command Manual",
          fileSize: "3.2 MB",
          url: "#"
        },
        quiz: [
          {
            id: "int_q2",
            question: "Which command monitors RMAN operations in real-time, detecting blocks undergoing database compression or encryption?",
            options: ["LIST BACKUP", "SHOW ALL", "REPORT NEED BACKUP", "V$RMAN_STATUS view analysis"],
            correctAnswerIndex: 3,
            explanation: "Inspecting V$RMAN_STATUS lists backup channels, current operational percentage completion, throughput indicators, and performance status."
          }
        ]
      },
      {
        id: "int_mod3",
        title: "Automated Storage Management (ASM)",
        description: "Demystify ASM architectural paradigms, ASM disk group creation, redundancy constraints (External, Normal, High), ASM background processors, and direct file orchestration.",
        duration: "6 Hours",
        xpValue: 140,
        labs: [
          "Create mirroring volumes using Oracle ASM dynamic disk structures",
          "Rebalance ASM disk groupings physically during active database transactions"
        ]
      },
      {
        id: "int_mod4",
        title: "Data Pump Logical Architectures",
        description: "Perform large database migrations using high-performance expdp & impdp commands, configure data-filtering, schema-remap flags, and remote network pipelines.",
        duration: "6 Hours",
        xpValue: 130,
        labs: [
          "Perform multi-schema export filtering on internal system segments",
          "Remap tablespaces and source database schemas on importing"
        ]
      }
    ]
  },
  {
    id: "path_advanced",
    title: "Advanced High-Availability & Cluster Engineering",
    difficulty: "Advanced",
    description: "Install Oracle RAC (Real Application Clusters), build synchronous disaster standby environments with Data Guard, and replicate microsecond modifications with GoldenGate.",
    duration: "30 Hours",
    modulesCount: 5,
    progress: 0,
    badgeName: "Oracle HA Architect",
    iconName: "ServerCrash",
    modules: [
      {
        id: "adv_mod1",
        title: "Oracle RAC - Real Application Clusters",
        description: "Master Oracle Grid Infrastructure architectures, cluster lock manager coordination, shared ASM disk paths, OCR, and Voting Files setup.",
        duration: "7 Hours",
        xpValue: 200,
        labs: [
          "Trace inter-node cache fusion delays monitoring GV$ SYSSTAs",
          "Validate Voting Disk cluster consensus mechanisms and health logs",
          "Perform rolling patching updates on a active two-node cluster"
        ],
        downloadablePdf: {
          title: "Grid Infrastructure Custom Patching Plan",
          fileSize: "4.1 MB",
          url: "#"
        },
        quiz: [
          {
            id: "adv_q1",
            question: "What core cluster infrastructure component tracks active cluster node membership, managing node consensus to prevent split-brain?",
            options: ["OCR (Oracle Cluster Registry)", "Voting Disks (Voting Files)", "Cache Fusion Engine", "GCS (Global Cache Service)"],
            correctAnswerIndex: 1,
            explanation: "Voting Files validate active cluster membership, confirming which nodes are currently heartbeat communicating, allowing node eviction during network splits."
          }
        ]
      },
      {
        id: "adv_mod2",
        title: "Active Data Guard - Synchronous Replication",
        description: "Build high-integrity primary/standby architectures, configure synchronous redo transfers, resolve network standby gaps, and trigger secure database failover exercises.",
        duration: "7 Hours",
        xpValue: 200,
        labs: [
          "Deploy an Active Physical Standby on distinct remote network architectures",
          "Simulate full network partitions and perform controlled Switchover",
          "Optimize redo shipping buffers using custom SYNC and ASYNC configurations"
        ],
        quiz: [
          {
            id: "adv_q2",
            question: "Which protection mode guarantees zero data loss by halting primary write operations if a standby fails to log the redo blocks?",
            options: ["Maximum Performance", "Maximum Availability", "Maximum Protection", "Maximum Redundant"],
            correctAnswerIndex: 2,
            explanation: "Maximum Protection mode guarantees absolute zero data loss, requiring at least one standby node write confirmation, sacrificing primary availability over consistency."
          }
        ]
      },
      {
        id: "adv_mod3",
        title: "Oracle GoldenGate Replications",
        description: "Implement transactional microsecond capture with bidirectional Extract/Replicat processes, manage trail files, and solve primary key conflicts.",
        duration: "6 Hours",
        xpValue: 180,
        labs: [
          "Configure standard integrated logical capture extraction processes",
          "Develop conflict detection resolution handlers for concurrent active-active masters"
        ]
      },
      {
        id: "adv_mod4",
        title: "Exadata Database Machine Engineering",
        description: "Understand Smart Scan storage cell offload features, flash cache integration, storage indexes, Exadata-specific hardware layers, and performance optimization.",
        duration: "5 Hours",
        xpValue: 180,
        labs: [
          "Simulate Smart Scan performance on multi-gigabyte transactional tables",
          "Configure active flash cache write-back parameters"
        ]
      },
      {
        id: "adv_mod5",
        title: "Oracle Cloud Infrastructure (OCI) Cloud DBA",
        description: "Deploy Oracle Base DB instances on OCI Cloud Virtual Networks, establish security rules, deploy Exadata Cloud Service, configure automated backups, and perform hybrid lift-and-shift.",
        duration: "5 Hours",
        xpValue: 160,
        labs: [
          "Provision an Autonomous Data Warehouse (ADW) container on Oracle OCI",
          "Migrate local on-prem database schema directly to Cloud Storage buckets"
        ]
      }
    ]
  },
  {
    id: "path_expert",
    title: "Expert-Tier DBA Diagnostics & Troubleshooting",
    difficulty: "Expert",
    description: "Orchestrate recovery paradigms, isolate active database locks across clustering systems, rebuild corrupt structures, resolve major performance issues.",
    duration: "35 Hours",
    modulesCount: 4,
    progress: 0,
    badgeName: "Oracle Master DBA",
    iconName: "ShieldAlert",
    modules: [
      {
        id: "exp_mod1",
        title: "Comprehensive Performance Tuning & Optimizations",
        description: "Diagnose system execution flows using Automatic Workload Repository (AWR), SQL Trace pipelines, Active Session History (ASH), dynamic profiling, and outline baselines.",
        duration: "9 Hours",
        xpValue: 250,
        labs: [
          "Isolate high-impact physical disk I/O queries using custom AWR performance metrics",
          "Implement custom SQL Plan Baselines to safeguard critical transaction environments",
          "Monitor active blocking operations by tracing system-wide dynamic ASH reports"
        ],
        downloadablePdf: {
          title: "AWR Metrics Interpretation Guide Book",
          fileSize: "5.5 MB",
          url: "#"
        },
        quiz: [
          {
            id: "exp_q1",
            question: "Which diagnostic report tracks detailed historical sub-second database wait states without long snapshot intervals?",
            options: ["AWR (Automatic Workload Repository)", "ADDM (Automatic Database Diagnostic Monitor)", "ASH (Active Session History)", "Data Dictionary Trace"],
            correctAnswerIndex: 2,
            explanation: "ASH samples active session wait states every single second, residing in memories for real-time pinpoint drill downs into ephemeral bottleneck causes."
          }
        ]
      },
      {
        id: "exp_mod2",
        title: "Extreme Disaster Recovery Orchestration",
        description: "Develop enterprise-grade multi-cluster high availability disaster plan patterns. Implement cross-region failover protocols, data corruption repairs, and standby integrations.",
        duration: "9 Hours",
        xpValue: 220,
        labs: [
          "Execute full-scale multi-standby active cluster database migration dry-runs",
          "Analyze block corruption logs using RMAN physical blockrecover procedures"
        ]
      },
      {
        id: "exp_mod3",
        title: "Production DBA Scenario Diagnostics",
        description: "Triage severe production-critical outages including system tablespace corruption, lost SPFILE/controlfiles, memory latch contentions, and listener thread blockages.",
        duration: "9 Hours",
        xpValue: 240,
        labs: [
          "Diagnose latch free and cache buffer chain memory contention logs",
          "Manually reconstruct controlfiles from raw traces during system panic simulations"
        ]
      },
      {
        id: "exp_mod4",
        title: "Comprehensive Database Migration Strategies",
        description: "Transition major multiterabyte transactional legacy systems to modern cloud versions with zero physical database downtime, leveraging cross-platform transportable tablespaces.",
        duration: "8 Hours",
        xpValue: 210,
        labs: [
          "Perform real standby cross-endian database backup transformations",
          "Validate structural consistency checks before starting platform live cutover procedures"
        ]
      }
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art1",
    title: "Resolving ORA-01555 Snapshot Too Old: Deep Architectural Diagnostic Guide",
    category: "Real-time Production Issues",
    summary: "Explore why ORA-01555 occurs in complex analytical queries, how read-consistency reads undo blocks, and production mitigation strategies.",
    content: `Oracle Database relies on Undo segments to provide **Multi-Version Concurrency Control (MVCC)** and read consistency. When a long-running SELECT query begins, Oracle notes the current **System Commit Number (SCN)**. For every block read during the query's execution, Oracle must reconstruct the exact data block as it existed at that specific starting SCN.

If other concurrent transaction sessions make extensive changes to the same tables and commit, the original data images are kept in the undo tablespace. However, if the undo tablespace experiences high transaction volumes and runs out of allocated active undo segments, Oracle will overwrite committed undo blocks.

When the long-running query finally attempts to read a block that has had its corresponding undo overwritten, it throws:
\`\`\`
ORA-01555: snapshot too old: rollback segment number 10 with name \"_SYSSMU10_123$\" too small
\`\`\`

### Architectural Mechanism Illustrated

\`\`\`
[Query SCN: 10050] -----> Attempts to read Block A
   |
   +--> Block A changed at SCN 10080 by Tx B (Committed)
   |
   +--> Oracle checks Undo Segment for older version of Block A (SCN 10050)
   |
   +--> CASE 1: Undo block exists -> Row successfully rebuilt with read consistency!
   +--> CASE 2: Undo block overwritten because of extreme transactional activity -> ORA-01555 occurs!
\`\`\`

### Comprehensive Troubleshooting Steps

#### 1. Confirm the Active Undo Segment Allocation & Parameters
Check if the undo management is set to auto and review your current UNDO parameter configuration:
\`\`\`sql
-- Verify undo database variables
SELECT name, value FROM v$parameter 
WHERE name IN ('undo_management', 'undo_retention', 'undo_tablespace');
\`\`\`

#### 2. Analyze undo tablespace space pressure logs
Query current tablespace space consumption and verify if undo auto-extend is active:
\`\`\`sql
SELECT tablespace_name, file_name, bytes/1024/1024 as size_mb, autoextensible 
FROM dba_data_files 
WHERE tablespace_name = (SELECT value FROM v$parameter WHERE name = 'undo_tablespace');
\`\`\`

#### 3. Monitor active query duration and identify the exact ORA-01555 SCN boundary
Check Oracle Alert Logs or query the automatic workload repository historical records to find the culprit:
\`\`\`sql
SELECT begin_time, end_time, undoblks, txncount, maxquerylen, ssolderrcnt, nospaceerrcnt 
FROM v$undostat 
ORDER BY ssolderrcnt DESC;
\`\`\`

### Concrete Resolution Guidelines

1. **Auto-Extend Tablespace Capacity**: Assign sufficient storage to the undo datafile, allowing it to dynamically expand during intense concurrent batch computations.
2. **Increase UndoSizing Minimum Retention Time**:
   \`\`\`sql
   ALTER SYSTEM SET undo_retention = 14400 SCOPE=BOTH; -- Extend to 4 hours
   \`\`\`
3. **Impose Undo Guarantee Constraints**: Enforce strict retention boundaries, prioritizing query read-integrity over transaction rejection:
   \`\`\`sql
   ALTER TABLESPACE undotbs1 RETENTION GUARANTEE;
   \`\`\`
4. **Tune Bulk Transaction Freq**: Break down major updates or batch PL/SQL loops so they do not commit recursively inside a single open loop cursor!`,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 10, 2026",
    readTime: "8 mins read",
    tags: ["Undo", "ORA-01555", "Performance", "Diagnostics"],
    bookmarksCount: 342,
    likesCount: 512
  },
  {
    id: "art2",
    title: "Active Data Guard Lag Troubleshooting & DR Synchronization Strategies",
    category: "Data Guard",
    summary: "Step-by-step diagnostic strategies to isolate transport and apply lag, resolve network latency gaps, and handle physical standby redo sequence issues.",
    content: `When orchestrating business continuity architectures with **Oracle Data Guard**, keeping the Physical Standby DB structurally synchronized with the Primary dataset is critical. LAG manifests as either **Transport Lag** (the delay in sending redo files over the network) or **Apply Lag** (the delay in standby applying received redo blocks).

### Data Guard Information Flows

\`\`\`
PRIMARY DATABASE                 STANDBY DATABASE
[Redo Buffer]                    [Standby Redo Logs]
      |                                  |
   (LNS Process)                     (RFS Process)
      |                                  |
      +---------[Network Pipe]----------->
                                         |
                                   (MRP Process)
                                         |
                                 [Active Data Files]
\`\`\`

### Diagnostics Checklist

#### 1. Analyze Core Standby Redo Transfer Lag
Execute the following query on the Standby engine database to evaluate the current latency metrics:
\`\`\`sql
-- Execute on Standby Node
SELECT name, value, time_computed 
FROM v$dataguard_stats 
WHERE name IN ('transport lag', 'apply lag', 'estimated startup time');
\`\`\`

#### 2. Verify Standby Archival Gaps
Confirm if the standby instance is currently missing log sequences, which forces asynchronous network pulls:
\`\`\`sql
-- Execute on standby to find missing redo sequences
SELECT thread#, low_sequence#, high_sequence# 
FROM v$archive_gap;
\`\`\`

#### 3. Observe the Managed Recovery Process (MRP) execution rate
Check if the MRP coordinate is active and verify its processing speed:
\`\`\`sql
SELECT process, status, thread#, sequence#, block#, active_agents 
FROM v$managed_standby 
WHERE process IN ('MRP0', 'RFS');
\`\`\`

### Resolution Playbook

If you detect substantial standby gaps:
1. **Optimize Network MTU Sizes**: Configure high network buffer sizes within TCP variables, modifying Oracle SQLNET configs for maximum payload transfer speed:
   \`\`\`ini
   # Add to sqlnet.ora on both ends
   DEFAULT_SDU_SIZE=32768
   SEND_BUF_SIZE=1048576
   RECV_BUF_SIZE=1048576
   \`\`\`
2. **Implement Multi-Threaded Redo Apply**: Fire up parallel execution lines to increase MRP structural application rates:
   \`\`\`sql
   -- On Standby DB
   ALTER DATABASE RECOVER MANAGED STANDBY DATABASE CANCEL;
   ALTER DATABASE RECOVER MANAGED STANDBY DATABASE DISCONNECT USING CURRENT LOGFILE PARALLEL 8;
   \`\`\`
3. **Register Missing Log Sequences Manually**: If deep network outages caused RFS synchronization gaps, manually fetch log fragments from Primary and register them on Sandby:
   \`\`\`sql
   ALTER DATABASE REGISTER LOGFILE '/u01/app/oracle/fast_recovery_area/arch_thread_1_seq_1024.dbf';
   \`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 18, 2026",
    readTime: "12 mins read",
    tags: ["Data Guard", "Standby", "Disaster Recovery", "MRP"],
    bookmarksCount: 289,
    likesCount: 395
  },
  {
    id: "art3",
    title: "SQL Performance Tuning: Analyzing execution plans & hints usage",
    category: "Performance Tuning",
    summary: "How to interpret AWR reports, trace slow physical queries using DBMS_XPLAN, and append optimal optimizer hints safely.",
    content: `When a SQL execution plan shifts unexpectedly, it can trigger severe online transaction bottlenecks. Isolating plan degradation requires a structured methodology to diagnose execution statistics, verify index utilization, and analyze optimizer cost metrics.

### Identifying Bad Execution Plans

Query the dynamic SGA library cursor caches to pinpoint queries experiencing anomalous CPU or memory consumption spikes:
\`\`\`sql
SELECT sql_id, child_number, plan_hash_value, executions, elapsed_time/1000000 avg_elapsed_sec, buffer_gets/executions avg_buffer_gets
FROM v$sql
WHERE sql_text LIKE '%CRITICAL_TRANSACTIONS%'
ORDER BY elapsed_time DESC;
\`\`\`

Generates detailed execution plans containing structural costs, filter metrics, and dynamic partitioning keys:
\`\`\`sql
SELECT * FROM TABLE(dbms_xplan.display_cursor('bg6y4wtr39q9z', 0, 'ALLSTATS LAST'));
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 22, 2026",
    readTime: "10 mins read",
    tags: ["Performance", "Execution Plans", "AWR", "Optimizations"],
    bookmarksCount: 412,
    likesCount: 651
  },
  {
    id: "art4",
    title: "Manual Oracle Database Creation: A Complete Step-by-Step Guide",
    category: "Oracle DBA",
    summary: "Learn how to manually provision and structure an Oracle Database from terminal commands to SQL execution, including directories, init files, and build scripts.",
    content: `Creating an Oracle database manually gives you complete control over the file structures, initial memory parameters, and diagnostic destinations. This guide walks you through every OS-level prep and SQL script execution required.

### 1. Directory Blueprint & OS Permissions

First, create the necessary structural skeleton for control files, datafiles, and diagnostic logs.

\`\`\`bash
login as: oracle
oracle@192.168.1.101's password:
Last login: Sun Jul 23 18:29:57 2017

[oracle@srvr1 ~]$ id
uid=500(oracle) gid=501(oinstall) groups=500(dba),501(oinstall)

[oracle@srvr1 ~]$ cd /prod
[oracle@srvr1 prod]$ mkdir icici
[oracle@srvr1 prod]$ cd icici/
[oracle@srvr1 icici]$ pwd
/prod/icici

[oracle@srvr1 icici]$ mkdir admin
[oracle@srvr1 icici]$ mkdir oradata
[oracle@srvr1 icici]$ ls
admin  oradata
\`\`\`

### 2. Environment Variables via ORATAB

Register the database inside \`/etc/oratab\` so environment scripts can detect it.

\`\`\`bash
[oracle@srvr1 ~]$ cd /etc/
[oracle@srvr1 etc]$ vi oratab
\`\`\`
Add the following line to the file, then save and quit (\`esc + :wq!\`):
\`\`\`text
icici:/u01/app/oracle/product/11.1.0/db_1:Y
\`\`\`

Source the environment manually using \`oraenv\`:
\`\`\`bash
[oracle@srvr1 ~]$ . oraenv
ORACLE_SID = [oracle] ? icici
The Oracle base for ORACLE_HOME=/u01/app/oracle/product/11.1.0/db_1/ is /u01/app/oracle

[oracle@srvr1 ~]$ echo $ORACLE_HOME
/u01/app/oracle/product/11.1.0/db_1
\`\`\`

### 3. Blueprint the Initial PFILE

Configure the manual initialization parameter file (\`init<SID>.ora\`).

\`\`\`bash
[oracle@srvr1 icici]$ cd /u01/app/oracle/product/11.1.0/db_1/dbs/
[oracle@srvr1 dbs]$ vi initicici.ora
\`\`\`
Configure basic instance parameters:
\`\`\`ini
db_name=icici
compatible=11.1.0
db_block_size=4096
db_cache_size=150m
shared_pool_size=120m
log_buffer=20000
control_files=('/prod/icici/oradata/control01.ctl','/prod/icici/oradata/control02.ctl')
undo_management=auto
undo_tablespace=undotbs
diagnostic_dest=/prod/icici/admin
\`\`\`
Save and exit with (\`:wq!\`).

### 4. Create the Database Execution Script

Write a consolidated SQL build file to instruct Oracle on file layouts.

\`\`\`bash
[oracle@srvr1 dbs]$ cd /prod/icici
[oracle@srvr1 icici]$ vi dbcreate.sql
\`\`\`
Define the database blocks:
\`\`\`sql
create database icici
datafile '/prod/icici/oradata/system01.dbf' size 300m
sysaux datafile '/prod/icici/oradata/sysaux01.dbf' size 200m
undo tablespace undotbs datafile '/prod/icici/oradata/undotbs01.dbf' size 100m
default temporary tablespace temp tempfile '/prod/icici/oradata/temp01.dbf' size 100m
default tablespace users datafile '/prod/icici/oradata/users01.dbf' size 300m
logfile
group 1 ('/prod/icici/oradata/redo1a.log', '/prod/icici/oradata/redo1b.log') size 50m,
group 2 ('/prod/icici/oradata/redo2a.log', '/prod/icici/oradata/redo2b.log') size 50m
character set UTF8;
\`\`\`
Save and quit. Assign correct unix permissions so SQL*Plus can execute it.
\`\`\`bash
[oracle@srvr1 icici]$ chmod 777 dbcreate.sql
[oracle@srvr1 icici]$ ll
total 12
drwxr-xr-x 2 oracle oinstall 4096 Jul 23 18:49 admin
-rwxrwxrwx 1 oracle oinstall  514 Jul 23 20:35 dbcreate.sql
drwxr-xr-x 2 oracle oinstall 4096 Jul 23 18:49 oradata
\`\`\`

### 5. Spawn Instance & Check Metric Destinations

Connect as SYSDBA and initialize the SGA based on your PFILE parameters.

\`\`\`bash
[oracle@srvr1 icici]$ sqlplus / as sysdba
SQL*Plus: Release 11.1.0.6.0 - Production on Sun Jul 23 20:49:31 2017

SQL> startup nomount;
ORACLE instance started.
\`\`\`
Before running the creation scripts, find where core alert logs will be tracked.
\`\`\`sql
SQL> show parameter back

NAME                                 TYPE       VALUE
------------------------------------ ---------- ------------------------------
background_core_dump                 string     partial
background_dump_dest                 string     /prod/icici/admin/diag/rdbms/icici/icici/trace
\`\`\`

### 6. Monitor & Execute Core Build Routines

Open a **2nd SSH terminal session** to tail the alert log and watch the background process orchestration in real-time.
\`\`\`bash
# Terminal 2 - Background Diagnostic Monitor
[oracle@srvr1 ~]$ cd /prod/icici/admin/diag/rdbms/icici/icici/trace
[oracle@srvr1 trace]$ tail -f alert_icici.log
DBWU started with pid=7, OS id=19763
...
\`\`\`

Go back to **Terminal 1** and trigger the build script. Once successful, run standard catalog build routines.
\`\`\`sql
SQL> @dbcreate.sql

Database created.

-- Execute Oracle base structural views and data-dictionaries
SQL> @?/rdbms/admin/catalog.sql
SQL> @?/rdbms/admin/catproc.sql
SQL> conn system/manager
SQL> @?/sqlplus/admin/pupbld.sql
SQL> exit
\`\`\`

### 7. Validation & Healthchecks

Sign back into SQL*Plus and verify that your hand-built instance is online.

\`\`\`sql
SQL> select name, created, sysdate from v$database;

NAME      CREATED     SYSDATE
--------- --------- ---------
ICICI     23-JUL-17 23-JUL-17

SQL> select status from v$instance;

STATUS
---------
OPEN
\`\`\`
Your manual instance architecture is successfully established and fully active.`,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 26, 2026",
    readTime: "6 mins read",
    tags: ["Oracle DBA", "Database Creation", "Architecture", "Basics"],
    bookmarksCount: 154,
    likesCount: 887
  },
  {
    id: "art5",
    title: "Managing Oracle Database Listeners & Net Services (TNS)",
    category: "Oracle DBA",
    summary: "Comprehensive exploration of Oracle Listener architecture, LSNRCTL management, listener.ora parameters, and client-server PMON connection handovers.",
    content: `Whenever there is a new connection to an Oracle database, it first goes through the **Oracle Listener**. The primary responsibility of the Oracle Listener is to identify and receive incoming client requests and hand over those incoming connections to the physical database instance. It is also responsible for checking and handing over the login credentials into the database.

There is no persistent operational relationship between the database instance and the listener service, which means the database and the listener don’t have to be running together. In other words, they are separated services. In order for a new client connection to happen, the listener must be actively running. However, it is not necessary for the listener to be up to keep existing connections alive; if you shut down the listener while there are 100 active connections, those connections continue to execute normally, but new connections will be rejected.

The listener receives the initial connect packet, validates the requests, and hands them over to the **PMON (Process Monitor)** background process, which spawns or assigns an active Server Process to service the client.

### Client-to-Database PMON Handshake Illustrated

\`\`\`text
[ Client Process ] 
       | (Sends SQL Connect Packet)
       v
[ Oracle Listener ] (Evaluates & checks port 1521)
       |
       v (Handovers Connection Credentials)
[ PMON Process ] (Allocates memory bounds inside PGA)
       |
       v (Spawns/Wires Connection)
[ Server Process ] <---> [ Database Instance Memory & Files ]
\`\`\`

### Common Listener Management via LSNRCTL

The **LSNRCTL (Listener Control Utility)** is used to start, stop, scale, and inspect listener operations.

#### Identify Active processes via OS:
\`\`\`bash
# Identify if listener threads are running at the OS level
ps -ef | grep tns
\`\`\`

#### Launch the Listener CLI:
\`\`\`bash
# Start connection to listener utility
lsnrctl
\`\`\`

#### Common LSNRCTL CLI commands:
- **lsnrctl status**: Check if the listener is up, which ports it is listening on, and which instances are registered.
- **lsnrctl start**: Activates the listener daemon.
- **lsnrctl stop**: Shuts down the listener.
- **lsnrctl reload**: Forces the listener to reload its configuration file (listener.ora) without disconnecting active sessions.
- **lsnrctl exit**: Exits the LSNRCTL shell.

### Structuring the listener.ora Config File

The listener.ora file is normally located in \`$ORACLE_HOME/network/admin\`:
\`\`\`text
# Sample LISTENER.ORA Configuration
LISTENER =
  (DESCRIPTION_LIST =
    (DESCRIPTION =
      (ADDRESS = (PROTOCOL = TCP)(HOST = srvr1.local)(PORT = 1521))
    )
  )

SID_LIST_LISTENER =
  (SID_LIST =
    (SID_DESC =
      (GLOBAL_DBNAME = PROD)
      (ORACLE_HOME = /u01/app/oracle/product/11.1.0/db_1)
      (SID_NAME = icici)
    )
  )
\`\`\`

### Resolving Client TNS Mappings: tnsnames.ora

TNS (Transparent Network Substrate) is Oracle's custom network protocol enabling seamless client-to-database communications.
\`\`\`text
# Sample TNSNAMES.ORA Configuration
PROD_CONNECTION =
  (DESCRIPTION =
    (ADDRESS_LIST =
      (ADDRESS = (PROTOCOL = TCP)(HOST = 192.168.1.101)(PORT = 1521))
    )
    (CONNECT_DATA =
      (SERVICE_NAME = PROD)
    )
  )
\`\`\`
TNS offers connection-oriented communications, automated client load-balancing, socket reuse, and peak connection pooling out-of-the-box.`,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 25, 2026",
    readTime: "5 mins read",
    tags: ["Networking", "Listener", "TNS", "LSNRCTL"],
    bookmarksCount: 221,
    likesCount: 654
  },
  {
    id: "art6",
    title: "SQL Deep Dive: Comprehensive DDL, DML, DCL, and TCL Structured Reference",
    category: "Oracle SQL",
    summary: "Detailed syntax breakdown of Oracle Structured Query Language (SQL) divisions, comprising Data Definition Language, Data Manipulation Language, Data Control, and Transaction Control commands.",
    content: `Structured Query Language (SQL) is the standard language used to interact with relational database engines. It allows users to define schemas, manipulate fields, restrict access control, and manage transactions. SQL is divided into four critical sub-languages:
- **DDL**: Data Definition Language (Defines DB structure)
- **DML**: Data Manipulation Language (Manipulates DB data records)
- **DCL**: Data Control Language (Restricts system privileges and user access)
- **TCL**: Transaction Control Language (Manages transactional logical blocks)

### SQL Commands Taxonomy

| Category | Commands Covered | Core Operational Function |
|---|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE, RENAME | Structures relational tablespaces, indexes, and tables |
| DML | SELECT, INSERT, UPDATE, DELETE | Queries, updates, and deletes individual row records |
| DCL | GRANT, REVOKE | Controls role permissions and schema access security |
| TCL | COMMIT, ROLLBACK, SAVEPOINT | Solidifies data changes or rolls back memory anomalies |

---

### Data Definition Language (DDL)

DDL statements create and modify schema metadata structures. DDL commands auto-commit their changes immediately in Oracle DBA.

#### CREATE - Instantiate a new physical table:
\`\`\`sql
CREATE TABLE Persons (
    PersonID int,
    LastName varchar(255),
    FirstName varchar(255),
    Address varchar(255),
    City varchar(255)
);
\`\`\`

#### ALTER - Modify structural properties:
\`\`\`sql
ALTER TABLE table_name ADD (column_name datatype);
\`\`\`

#### RENAME - Safely update table name descriptors:
\`\`\`sql
ALTER TABLE table_name RENAME TO new_table_name;
\`\`\`

#### DROP - Delete objects from the database directly:
\`\`\`sql
DROP TABLE table_name;
-- Note: Reclaims space if CASCADE constraints or purge is set!
\`\`\`

---

### Data Manipulation Language (DML)

DML operates on individual rows inside tables. They require a Transaction Control commit command to persist changes physically on disk.

#### INSERT - Append new data rows:
\`\`\`sql
INSERT INTO table_name (column1, column2, column3)
VALUES (value1, value2, value3);
\`\`\`

#### UPDATE - Modify existing columns:
\`\`\`sql
UPDATE table_name 
SET column1 = value1, column2 = value2 
WHERE condition;
\`\`\`

#### DELETE - Remove specific rows based on criteria:
\`\`\`sql
DELETE FROM table_name WHERE condition;
\`\`\`

---

### Data Control & Transaction Control (DCL / TCL)

DCL handles database security rules, while TCL handles transaction block consistency boundaries.

#### GRANT - Deliver absolute object and operational rights:
\`\`\`sql
GRANT SELECT, INSERT ON Persons TO app_user;
\`\`\`

#### REVOKE - Pull back user clearances:
\`\`\`sql
REVOKE INSERT ON Persons FROM app_user;
\`\`\`

#### TCL - Safely manage transactive scopes:
\`\`\`sql
-- COMMIT - lock in transaction changes safely
COMMIT;

-- ROLLBACK - Restore database to original state since last COMMIT
ROLLBACK;
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 25, 2026",
    readTime: "6 mins read",
    tags: ["SQL", "DDL", "DML", "TCL", "DCL"],
    bookmarksCount: 312,
    likesCount: 948
  },
  {
    id: "art7",
    title: "Understanding Oracle Redo Logs and the Archiver Process (ARCn)",
    category: "Oracle DBA",
    summary: "Isolating the critical role of Redo Logs, Archiver background threads, and the operational advantages of running databases in ARCHIVELOG Mode.",
    content: `In Oracle Database, every write operation is recorded as a redo record inside memory, which is immediately flushed to disk inside the active online Redo Log Files. An archive log is a cached copy of an online redo log that has filled up and rotated. It records every structural and data modification made to the instance.

### Redo and Archiver Process Flow Illustrated

\`\`\`text
[ System Memory: Redo Buffer ]
              |
              | (Flushed by LGWR process)
              v
     [ Online Redo Log 1 ] ----> (Rotates when full) ----> [ Online Redo Log 2 ]
              |                                                   |
              +--------------------> [ ARCn Process ] <-----------+
                                            |
                                            | (Writes file to backup home)
                                            v
                                    [ Archive Log 1 ]
\`\`\`

### Purpose of Archiving
Archive logs allow you to recover your database to any point in time, even if the disk or instances fail.

### How it works
When a database is running in **ARCHIVELOG Mode**, the log writer process (LGWR) cannot reuse or overwrite an online redo log group until it's been actively archived. The background process **ARCn** automatically archives redo log files when automatic archiving is enabled.

### Benefits of ARCHIVELOG Mode
- ARCHIVELOG mode gives you a massive amount of flexibility if something bad happens to your database, like database datafile corruption or loss.
- Allows fully interactive hot online backups without shutting down user transactions.
- Facilitates standby synchronizations with Active Data Guard.

### Contrast with NOARCHIVELOG Mode
In **NOARCHIVELOG** mode, you cannot recover to any specific point in time; the database performs slightly better because it doesn't have to write transactions to an archive log, but you lose all commits made since the last cold backup.`,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 24, 2026",
    readTime: "4 mins read",
    tags: ["Log Mode", "Archiver", "Redo Logs", "Storage"],
    bookmarksCount: 189,
    likesCount: 541
  },
  {
    id: "art8",
    title: "DBA Runbook: Enabling and Disabling ARCHIVELOG Mode Step-by-Step",
    category: "Oracle DBA",
    summary: "Command-by-command production playbook to migrate databases from NOARCHIVELOG to ARCHIVELOG mode and configure standard PFILE parameters.",
    content: `Transitioning an Oracle instance to ARCHIVELOG mode is a mandatory requirement for production environments. This standard runbook outlines the exact sequence of terminal operations and SQL*Plus scripts to enable or disable it.

### Enabling ARCHIVELOG Mode

#### Step 1: Safely shut down database
\`\`\`sql
-- Execute a clean checkpoint shutdown
SHUTDOWN IMMEDIATE;
\`\`\`

#### Step 2: Establish backup directories inside the OS
Create a directory in any of the file systems where you wish to store these archives.
\`\`\`bash
# Create directory at path location
mkdir -p /prod/dbname/admin/arch
\`\`\`

#### Step 3: Add parameters to existing parameters in PFILE
Open your parameter file using \`vi\` inside UNIX commands directory:
\`\`\`bash
cd $ORACLE_HOME/dbs
vi initicici.ora
\`\`\`

##### Configuration Parameters **till 9i**:
\`\`\`ini
log_archive_start=true
log_archive_format=redo_%s.arc
log_archive_dest=/prod/dbname/admin/arch
\`\`\`

##### Configuration Parameters **from 10g onwards**:
\`\`\`ini
log_archive_format=redo_%t_%s_%r.arc
log_archive_dest=/prod/dbname/admin/arch
\`\`\`

#### Step 4: Start database in mount status
\`\`\`sql
STARTUP MOUNT;

-- Run query to verify current mode
SELECT log_mode FROM v$database;

-- OR check via archive command
ARCHIVE LOG LIST;
\`\`\`

#### Step 5: Convert database to ARCHIVELOG mode
\`\`\`sql
-- Convert DB state
ALTER DATABASE ARCHIVELOG;

-- Query again in mount state to verify the mode has switched.
ARCHIVE LOG LIST;
\`\`\`

#### Step 6: Open the database
\`\`\`sql
ALTER DATABASE OPEN;

-- Check system instance status
SELECT status FROM v$instance;

-- Force a log switch to generate a test archive file on disk!
ALTER SYSTEM SWITCH LOGFILE;
\`\`\`
Verify archives are generated at \`/prod/dbname/admin/arch\`.

##### Views to Check:
- \`v$archived_log\`
- \`v$archive_dest\`
- \`v$log_history\`
- \`v$database\`
- \`v$archive_processes\`

---

### Disabling ARCHIVELOG Mode

To turn off archiving and return the database to NOARCHIVELOG mode:
\`\`\`sql
SHUTDOWN IMMEDIATE;
STARTUP MOUNT;
ALTER DATABASE NOARCHIVELOG;
ALTER DATABASE OPEN;
-- Run queries to verify log mode is now noarchivelog
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 24, 2026",
    readTime: "6 mins read",
    tags: ["Operations", "ARCHIVELOG", "Migration", "Alert Log"],
    bookmarksCount: 231,
    likesCount: 819
  },
  {
    id: "art9",
    title: "Oracle Parameter Configurations: Comprehensive PFILE vs. SPFILE Architectural Guide",
    category: "Oracle DBA",
    summary: "Understanding physical initialization param engines inside Oracle: highlighting locations, dynamic scope management, and command structures.",
    content: `Oracle Database parameter files control configuration settings — including memory bounds (SGA/PGA size properties), control file locations, maximum active processes, and logging scopes. These parameters are managed inside two formats: **PFILE** and **SPFILE**.

### PFILE: Parameter File
In Oracle, a PFILE is a text-based parameter file containing a list of the database's initialization parameters and their values.
- **Readable Format**: PFILES are read at instance startup time.
- **Editing**: Edited directly using any text editor like \`vi\` or \`Notepad\`. Changes only take effect when the database is restarted.
- **Conversion**: PFILES can be converted to SPFILES using the \`CREATE SPFILE FROM PFILE;\` statement.
- **Location**: Located under \`$ORACLE_HOME/dbs/\`.

### SPFILE: Server Parameter File
In Oracle, SPFILE stands for Server Parameter File, and it's a binary file that contains initialization parameters for the Oracle server.
- **No Direct Edits**: SPFILES cannot be edited directly; editing with standard text editors will corrupt the file.
- **Dynamic Scopes**: Persistent parameter changes are applied on-the-fly via \`ALTER SYSTEM SET\` commands, specifying MEMORY, SPFILE, or BOTH scopes.
- **RAC environments**: All cluster instances can share a single SPFILE stored on a shared ASM path.

---

### Operations Runbook: Setting Parameters in PFILE

Let's locate, open, and review parameter settings manually inside the shell:
\`\`\`bash
[oracle@srvr1 ~]$ echo $ORACLE_HOME
/u01/app/oracle/product/11.1.0/db_1

# Navigate to dbs directory
[oracle@srvr1 ~]$ cd /u01/app/oracle/product/11.1.0/db_1/dbs/
[oracle@srvr1 dbs]$ vi initicici.ora
\`\`\`

Specify parameters of the instance:
\`\`\`ini
db_name=icici
compatible=11.1.0
db_block_size=4096
db_cache_size=150m
shared_pool_size=120m
log_buffer=20000
control_files=('/prod/icici/oradata/control01.ctl')
undo_management=auto
\`\`\`
To save PFILE changes in \`vi\`, use: \`:wq!\`.

---

### Programmatic Parameter Control with SPFILES

Modify initialization variables safely using SQL statements:
\`\`\`sql
-- SCOPE=BOTH modifies hot running memory and writes to binary SPFILE persistently
ALTER SYSTEM SET shared_pool_size=150M SCOPE=BOTH;

-- SCOPE=SPFILE writes parameters that require database restart to be applied
ALTER SYSTEM SET processes=400 SCOPE=SPFILE;
\`\`\`

#### Swapping SPFILE / PFILE structures:
\`\`\`sql
-- Generate a human-readable parameter file from an active SPFILE binary
CREATE PFILE='/tmp/initicici.ora' FROM SPFILE;

-- Create an active SPFILE binary from a human-edited text file
CREATE SPFILE FROM PFILE='/tmp/initicici.ora';
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 23, 2026",
    readTime: "5 mins read",
    tags: ["SPFILE", "PFILE", "Architecture", "Instance Boot"],
    bookmarksCount: 145,
    likesCount: 611
  },
  {
    id: "art10",
    title: "Oracle Instance Lifecycle: Detailed Startup Modes and Shutdown Phases",
    category: "Oracle DBA",
    summary: "Isolating the critical phases of Starting up (NOMOUNT, MOUNT, OPEN, RESTRICT) and Shutting down (IMMEDIATE, ABORT, TRANSACTIONAL, NORMAL) Oracle databases.",
    content: `Managing database startup and shutdown modes is standard day-to-day operations for DBAs. Let's analyze the structural milestones of boot sequences and the mathematical mechanics of offline shutdown executions.

### Phase Milestones of Starting Up

\`\`\`text
   SHUTDOWN 
       | (Reads PFILE/SPFILE, allocates RAM SGA, starts background processes)
       v
   NOMOUNT 
       | (Opens and parses dynamic Control Files coordinates)
       v
    MOUNT
       | (Opens and verifies integrity checking on Datafiles and Redo logs)
       v
     OPEN (Database online for active client queries)
\`\`\`

#### 1. STARTUP NOMOUNT
- **Role**: Oracle opens and reads the parameter configuration file (spfile or pfile).
- **RAM**: Memory states get created inside the System Global Area (SGA).
- **Process**: Spawns core background processes.
- **Purpose**: Used for database creation or reconstructing/restoring lost control files.
\`\`\`sql
SQL> STARTUP NOMOUNT;
\`\`\`

#### 2. STARTUP MOUNT
- **Role**: Oracle opens and reads the active control files specified in parameter settings.
- **Maintenance**: Database is in a maintenance state; files are closed, allowing DBAs to rename files, enable logs, or configure standby paths.
\`\`\`sql
SQL> STARTUP MOUNT;
-- Mount database directly from an already active NOMOUNT state
SQL> ALTER DATABASE MOUNT;
\`\`\`

#### 3. OPEN STATE
- **Role**: Oracle performs online file consistency checks on datafiles and index tablespaces.
- **Availability**: Database is opened completely and made available to clients.
\`\`\`sql
-- Open database from mount state
SQL> ALTER DATABASE OPEN;
-- Or directly startup straight to open
SQL> STARTUP;
\`\`\`

#### 4. Specialized Startup Commands
- **Startup Restrict**: Starts the database restricting connections only to users with DBA privileges.
  \`\`\`sql
  SQL> STARTUP RESTRICT;
  SQL> ALTER SYSTEM DISABLE RESTRICTED SESSION;
  SQL> ALTER SYSTEM ENABLE RESTRICTED SESSION;
  \`\`\`
- **Suspending Database**: Halts all active physical I/O writes.
  \`\`\`sql
  SQL> ALTER SYSTEM SUSPEND;
  SQL> ALTER SYSTEM RESUME;
  \`\`\`

---

### Shutdown Modes in Oracle

When shutting down, Oracle handles connections, transaction commits, and write checkpoints differently:

| Shutdown modes | Normal | Transactional | Immediate | Abort |
|---|---|---|---|---|
| **Allows new connections** | No | No | No | No |
| **Wait until current sessions end** | Yes | No | No | No |
| **Wait until current transactions end** | Yes | Yes (Committed) | No (Uncommitted Rolled Back) | No (Killed Immediately) |
| **Forces a checkpoint and closes files**| Yes | Yes | Yes | No |

#### Production Best Practice: SHUTDOWN IMMEDIATE
This is the standard shutdown routine. It rolls back open transactions, saves cached pages to disk files, performs a clean checkpoint, updates structures, and unmounts the instance cleanly.
\`\`\`sql
SQL> SHUTDOWN IMMEDIATE;
\`\`\`

#### Emergency Option: SHUTDOWN ABORT
Used only when the database hangs or requires instant power-down. Does not write checkpoints or rollback data. Equivalent to pulling the power plug: **SMON** must perform crash recovery upon next reboot.
\`\`\`sql
SQL> SHUTDOWN ABORT;
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 22, 2026",
    readTime: "7 mins read",
    tags: ["Lifecycle", "Startup", "Shutdown", "Operations"],
    bookmarksCount: 298,
    likesCount: 772
  },
  {
    id: "art11",
    title: "Enterprise Tablespace Management: Storage Allocations, Autoextend, and Security",
    category: "Oracle DBA",
    summary: "Isolating tablespace administration commands: including physical datafile allocation, storage resizing, autoextend properties, and cascading drops.",
    content: `Oracle Database stores data logically inside **Tablespaces**, which map directly to the operating system physically via **Datafiles**. Proper allocation, storage sizing, and configuration of tablespaces prevent sudden out-of-space transaction aborts.

### Types of Tablespaces
- **Permanent Tablespace**: Used to store user applications, system tables, and metadata.
- **Undo Tablespace**: Used as virtual scratchpad to record undo segments blocks for query rollback and multi-version read consistency.
- **Temporary Tablespace**: Caches intermediate results of sorting operations and large analytical aggregations.

### Physical Architecture Breakdown

\`\`\`text
[ System Logical tablespace ] ----> [ Segments (Tables, Indexes) ]
                                            |
                                  [ Extents (Contiguous Blocks) ]
                                            |
                                  [ Relational Data Blocks (eg. 8KB) ]
                                            |
                                  [ Physical Host Datafile Disk Bytes ]
\`\`\`

---

### Creating and Modifying Tablespaces

#### Create a new Tablespace with default datafile:
\`\`\`sql
CREATE TABLESPACE TBSnew 
DATAFILE 'tbsnew_data.dbf' 
SIZE 50M;
\`\`\`

#### Check generated files sizes on disk:
\`\`\`sql
SELECT tablespace_name, file_name, bytes/1024/1024 AS size_mb 
FROM dba_data_files;
\`\`\`

#### Shifting tablespaces Offline/Online:
You can take a tablespace offline for maintenance, file repairs, or backups without interrupting other database applications.
\`\`\`sql
-- Take tablespace offline to block client connections
ALTER TABLESPACE tablespace_name OFFLINE;

-- Bring offline tablespace back online
ALTER TABLESPACE tablespace_name ONLINE;
\`\`\`
*Note: The SYSTEM tablespace, active UNDO tablespaces, and TEMP tablespaces cannot be taken offline.*

#### Changing Read-Only Mode:
\`\`\`sql
-- Restrict tablespaces to Read-Only mode to avoid writing locks
ALTER TABLESPACE tablespace_name READ ONLY;

-- Restore standard read-write permissions
ALTER TABLESPACE tablespace_name READ WRITE;
\`\`\`

---

### Datafile Sizing & Storage Expansion

There are three alternative ways to enlarge tablespace capacities to prevent disk space exhaustions:

#### Method 1: Append a new datafile to the tablespace:
\`\`\`sql
ALTER TABLESPACE TBSnew 
ADD DATAFILE 'tbsnew_customer_data.dbf' 
SIZE 20M;
\`\`\`

#### Method 2: Manually resize an existing active datafile:
\`\`\`sql
ALTER DATABASE DATAFILE 'tbsnew_customer_data.dbf' 
RESIZE 30M;
\`\`\`

#### Method 3: Configure automatic file size scaling (Autoextend):
\`\`\`sql
ALTER DATABASE DATAFILE 'tbsnew_customer_data.dbf' 
AUTOEXTEND ON NEXT 10M MAXSIZE 100M;
\`\`\`

---

### Safely Dropping Tablespaces

To remove a tablespace and also purge its physical files from the operating system:
\`\`\`sql
-- Standard drop - works only if tables are completely empty
DROP TABLESPACE TBSnew;

-- Production Best Practice: cascade removes indices and deletes physical files from OS
DROP TABLESPACE TBSnew 
INCLUDING CONTENTS AND DATAFILES 
CASCADE CONSTRAINTS;
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 21, 2026",
    readTime: "8 mins read",
    tags: ["Storage", "Tablespace", "Datafile", "Autoextend"],
    bookmarksCount: 312,
    likesCount: 889
  },
  {
    id: "art12",
    title: "Advanced Datafile Maintenance: Renaming and Relocating Storage Files",
    category: "Oracle DBA",
    summary: "Step-by-step DBA methodologies to rename or relocate physical datafiles at database level, tablespace level, or datafile level with minimum downtime.",
    content: `Over time, database administrators must rename physical files, move storage streams to faster disk mounts, or clean up typos. There are three alternative methodologies to perform this, depending on the severity of downtime constraints.

### The Three Renaming Methodologies at a Glance

| Methodology | Status / Downtime | Scope of Offline Data | Dynamic Requirements |
|---|---|---|---|
| **1. DB Level** | Full DB Shutdown | Entire DB offline | Always works, but requires downtime |
| **2. Tablespace Level** | DB stays Online | Only the target tablespace is offline | User app blocks on that tablespace |
| **3. Datafile Level** | DB stays Online | Only 1 specific datafile is offline | Requires database to be in ARCHIVELOG Mode |

---

### Method 1: Database Level Rename (Full Downtime)

Use this method when renaming multiple datafiles spanning across distinct tablespaces.

\`\`\`sql
-- Step 1: Safely shut down database
SHUTDOWN IMMEDIATE;
\`\`\`
\`\`bash
# Step 2: Move/Rename file physically inside the OS filesystem terminal
mv /prod/amex/oradata/xyzdata02 /prod/amex/oradata/xyzdata02.dbf
\`\`\`
\`\`sql
-- Step 3: Start database in mount status
STARTUP MOUNT;

-- Step 4: Rename metadata coordinates inside control files
ALTER DATABASE RENAME FILE 
  '/prod/amex/oradata/xyzdata02' 
TO 
  '/prod/amex/oradata/xyzdata02.dbf';

-- Step 5: Open database to clients
ALTER DATABASE OPEN;
\`\`\`

---

### Method 2: Tablespace Level Rename (Zero DB Downtime)

Use this method when relocation applies only to datafiles within a single, non-system tablespace.

\`\`\`sql
-- Step 1: Set the target tablespace offline
ALTER TABLESPACE XYZDATA OFFLINE;
\`\`\`
\`\`bash
# Step 2: Relocate or rename physical storage inside OS
mv /prod/amex/oradata/xyzdata03 /prod/amex/oradata/xyzdata03.dbf
\`\`\`
\`\`sql
-- Step 3: Update control file registers metadata
ALTER DATABASE RENAME FILE 
  '/prod/amex/oradata/xyzdata03' 
TO 
  '/prod/amex/oradata/xyzdata03.dbf';

-- Step 4: Re-enable tablespace access
ALTER TABLESPACE XYZDATA ONLINE;
\`\`\`

---

### Method 3: Datafile Level Rename (Zero Tablespace Downtime)

Use this method for single-file relocations on active databases. **Database must be running in ARCHIVELOG Mode.**

\`\`\`sql
-- Step 1: Take only the specific datafile offline (rest of tablespace stays open!)
ALTER DATABASE DATAFILE '/prod/amex/oradata/xyzdata04' OFFLINE;
\`\`\`
\`\`bash
# Step 2: Rename physical file at OS level
mv /prod/amex/oradata/xyzdata04 /prod/amex/oradata/xyzdata04.dbf
\`\`\`
\`\`sql
-- Step 3: Update metadata references
ALTER DATABASE RENAME FILE 
  '/prod/amex/oradata/xyzdata04' 
TO 
  '/prod/amex/oradata/xyzdata04.dbf';

-- Step 4: Synchronize checkpoint vectors via archive recover
RECOVER DATAFILE '/prod/amex/oradata/xyzdata04.dbf';

-- Step 5: Bring datafile back online
ALTER DATABASE DATAFILE '/prod/amex/oradata/xyzdata04.dbf' ONLINE;
\`\`\`

---

### Expert Selection Rules Matrix
- **Only 1 datafile mistake found** -> Use **Method 3**. Zero impact on rest of tablespace users!
- **More than 1 datafile mistakes under same tablespace** -> Use **Method 2**. Offline the tablespace cleanly.
- **More than 1 datafile mistakes spanning distinct tablespaces** -> Use **Method 1**. Requires DB Mt level relocate.`,
     author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 19, 2026",
    readTime: "7 mins read",
    tags: ["Storage", "Renaming Datafile", "Filesystem", "RMAN"],
    bookmarksCount: 204,
    likesCount: 512
  },
  {
    id: "art13",
    title: "Advanced PL/SQL Performance Optimization: Bulk Collect, Forall, and Dynamic SQL Tuning",
    category: "PL/SQL",
    summary: "Deep dive into PL/SQL engine context switching bottlenecks and step-by-step techniques to optimize bulk rows processing and secure dynamic SQL.",
    content: `When a PL/SQL block executes SQL statements, control moves repeatedly between the **PL/SQL Engine** and the **SQL Engine**. This transition is known as a **Context Switch**. When processing thousands of rows individually in a loop, context switching creates significant CPU overhead, lagging transaction outcomes.

### Context Switch Architecture Illustrated

\`\`\`text
[ PL/SQL Runtime Engine ]       (Context Switch)       [ SQL Database Engine ]
  |   - IF / THEN loops             =======>             - SELECT operations
  |   - Procedural lines            <=======             - INSERT / UPDATE
  |
  +-- (SLOW): Standard loop fetches row-by-row
  +-- (FAST): BULK COLLECT pulls arrays of rows in single block transition!
\`\`\`

### Comprehensive Tuning Playbook

#### 1. Leveraging BULK COLLECT for Bulk Fetches
Instead of fetching row-by-row, pull data in batches using the cursor-level \`BULK COLLECT\` instruction. Always specify a \`LIMIT\` clause to bound PGA memory consumption:
\`\`\`sql
DECLARE
    CURSOR emp_cur IS SELECT employee_id, salary FROM employees;
    TYPE emp_tab IS TABLE OF emp_cur%ROWTYPE;
    emp_data emp_tab;
BEGIN
    OPEN emp_cur;
    LOOP
        FETCH emp_cur BULK COLLECT INTO emp_data LIMIT 1000; -- PGA Safe batching
        EXIT WHEN emp_data.COUNT = 0;
        
        -- Run procedural checks
        FOR i IN 1..emp_data.COUNT LOOP
            NULL; -- Custom logic resides here
        END LOOP;
    END LOOP;
    CLOSE emp_cur;
END;
/
\`\`\`

#### 2. Accelerating Writes with FORALL
The \`FORALL\` statement binds procedural collections to DML bulk statements, issuing bulk updates or inserts in a single context shift:
\`\`\`sql
DECLARE
    TYPE id_list IS TABLE OF employees.employee_id%TYPE;
    emp_ids id_list := id_list(101, 102, 105, 110);
BEGIN
    -- Single context transition to the SQL engine for all updates!
    FORALL i IN emp_ids.FIRST..emp_ids.LAST
        UPDATE employees 
        SET salary = salary * 1.05 
        WHERE employee_id = emp_ids(i);
    COMMIT;
END;
/
\`\`\`

#### 3. Securing Dynamic SQL with Bind Variables
Dynamic SQL executes queries compiled at runtime. Never concatenate strings directly; that triggers full hard parses and exposes systems to SQL Injection. Always append bind variables using \`USING\` clauses:
\`\`\`sql
-- SQL INJECTION HAZARD (Do not use in production!)
-- EXECUTE IMMEDIATE 'SELECT salary FROM employees WHERE employee_id = ' || user_input;

-- PRODUCTION-SAFE SECURE BINDING
DECLARE
    v_salary NUMBER;
    v_id     NUMBER := 105;
BEGIN
    EXECUTE IMMEDIATE 'SELECT salary FROM employees WHERE employee_id = :id'
    INTO v_salary
    USING v_id; -- Core bind variable
END;
/
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 25, 2026",
    readTime: "8 mins read",
    tags: ["PL/SQL", "Performance", "Bulk Collect", "Dynamic SQL"],
    bookmarksCount: 215,
    likesCount: 489
  },
  {
    id: "art14",
    title: "Oracle Real Application Clusters (RAC): Troubleshooting Node Eviction & Cache Fusion Delays",
    category: "RAC",
    summary: "Isolate inter-node interconnect network latency bottlenecks, configure jumbo frames, and analyze GCS/GES cluster registries.",
    content: `**Oracle Real Application Clusters (RAC)** provide active-active scaling where multiple instances mount a single shared database. **Cache Fusion** is the clustering heartbeat that moves data blocks directly between instance buffers over a private high-speed interconnect. When block transfer times exceed critical thresholds, node eviction (split-brain avoidance) or session hang states occur.

### Instance Cohesion Wait States Illustrated

\`\`\`text
  [ RAC Node 1: INST_1 ]  <=========[ Interconnect Inter-Switch ]=========>  [ RAC Node 2: INST_2 ]
   Shared Block Requested                gc cr block 2-way                    Returns active copy
        (GCS Lock)                                                                (GCS Lock)
\`\`\`

Wait events to monitor:
- **gc current block 2-way / 3-way**: Real-time instance block requests.
- **gc cr block 2-way / 3-way**: Read-consistent block transfers.
- **gc block lost**: Extremely dangerous - indicates packet drops or switch issues!

### RAC Troubleshooting Diagnostics Protocol

#### 1. Analyze Cache Fusion Wait Metrics
Query cluster interconnect statistics to pinpoint transfer latency bottlenecks:
\`\`\`sql
SELECT event, total_waits, time_waited, average_wait 
FROM v$system_event 
WHERE event LIKE 'gc%' 
ORDER BY time_waited DESC;
\`\`\`
*Average waits exceeding 2.5 milliseconds typical suggest private switch overhead, duplex mismatches, or network card configuration flaws.*

#### 2. Core Interconnect MTU Verification
Ensure your private cluster interfaces utilize **Jumbo Frames (MTU=9000)** to avoid package fragmentations:
\`\`\`bash
# Run command inside terminal shell on RAC node
ifconfig bond0
# Verify that MTU 9000 is established
\`\`\`

#### 3. Trace Node Eviction logs inside Grid Infrastructure
When a cluster evicts a node, it logs details inside OCSSD (Oracle Cluster Synchronization Service Daemon) logs. Navigate to:
\`\`\`bash
cd $GRID_HOME/log/$HOSTNAME/cssd/
tail -n 250 ocssd.log
# Look for 'disk heartbeats lost' or 'network heartbeats lost' errors
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 24, 2026",
    readTime: "11 mins read",
    tags: ["RAC", "Clustering", "Cache Fusion", "Node Eviction"],
    bookmarksCount: 312,
    likesCount: 618
  },
  {
    id: "art15",
    title: "Oracle GoldenGate Architectural Replication: Configuring Extracts, Replicats, and Conflict Resolutions",
    category: "GoldenGate",
    summary: "Step-by-step runbook to configure transactional microsecond capturing, manage trail files, and solve bidirectional replication conflicts.",
    content: `**Oracle GoldenGate** delivers active-passive or active-active logical data replication across diverse instances. Unlike physical standby databases, GoldenGate parses online redo logs to capture SQL statements logically, writing them to binary **Trail Files** for remote transfer and apply processes.

### GoldenGate Data pipeline Architecture

\`\`\`text
[ SOURCE DATABASE SYSTEM ]                                         [ TARGET DATABASE SYSTEM ]
  Redo Logs --> [ Capture (Extract) ] ---> [ Local Trail ] 
                                                 |
                                         (Data Pump Process)
                                                 |
                                                 v
                                          [ Remote Trail ] ===> [ Delivery (Replicat) ] --> Apply
\`\`\`

### Step-by-Step Initial Configuration Runbook

#### 1. Enable Minimal Supplemental Logging on Source DB
In order for GoldenGate to capture update statements, Supplemental Logging must gather original row primary key details inside redo files:
\`\`\`sql
ALTER DATABASE ADD SUPPLEMENTAL LOG DATA;
ALTER DATABASE ADD SUPPLEMENTAL LOG DATA (PRIMARY KEY) COLUMNS;
SELECT supplemental_log_data_min, supplemental_log_data_pk FROM v$database;
\`\`\`

#### 2. Configure the EXTRACT Parameter File to Capture Data
Create the Extract variable file inside the GGSCI CLI framework directory:
\`\`\`text
-- file: $GG_HOME/dirprm/ext1.prm
EXTRACT ext1
USERID ggs_owner, PASSWORD encrypted_pwd
EXTTRAIL ./dirdat/et
TABLE hr.employees;
TABLE hr.departments;
\`\`\`

#### 3. Configure the REPLICAT Parameter File to Apply Data
Create the Replicat variable file to format target data modifications:
\`\`\`text
-- file: $GG_HOME/dirprm/rep1.prm
REPLICAT rep1
USERID ggs_owner, PASSWORD encrypted_pwd
ASSUMETARGETDEFS
MAP hr.employees, TARGET hr.employees;
MAP hr.departments, TARGET hr.departments;
\`\`\`

#### 4. Active monitoring using the GGSCI Shell
Validate capture delay speeds and trail processing sequences:
\`\`\`bash
ggsci
GGSCI> info all
GGSCI> view report ext1
GGSCI> info replicat rep1, showch
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 23, 2026",
    readTime: "9 mins read",
    tags: ["GoldenGate", "Logical Replication", "Extract", "Replicat"],
    bookmarksCount: 198,
    likesCount: 399
  },
  {
    id: "art16",
    title: "Linux Kernel Tuning for Oracle Database: Memory HugePages, Swappiness, and I/O Schedulers",
    category: "Linux for DBAs",
    summary: "Configure OS parameters, set HugePages memory bounds, optimize swap settings, and configure disk queuing policies for minimal transactional I/O latency.",
    content: `Oracle databases require highly dedicated operating system interactions to achieve maximum performance. Running default Linux configurations on high-RAM systems can lead to intensive system swap activity, massive kernel page table lockups, and bad execution latencies.

### Kernel Parameters Optimization Blueprint

#### 1. Configuring HugePages to Reduce Memory Overhead
On Linux, standard memory page allocations are **4 Kilobytes**. For an SGA size of 64GB, the OS must track millions of page descriptors, wasting gigabytes of RAM on page-table structures. **HugePages** increases page memory bounds to **2 Megabytes**, reducing dynamic page table lookups.

Calculate target HugePages:
\`\`\`text
HugePages_Total = (Target SGA Size / 2MB) + Safety Margin
\`\`\`
Verify calculations and append configurations to \`/etc/sysctl.conf\`:
\`\`\`ini
# Allocate HugePages statically inside sysctl
vm.nr_hugepages = 32800
\`\`
Applies changes instantly:
\`\`\`bash
sysctl -p
# Verify configurations in memory
grep Huge /proc/meminfo
\`\`\`

#### 2. Swappiness Constraints
Swap acts as disk overflow when physical memory gets highly active. However, having Linux swap out Oracle SGA pages degrades database transaction rates instantly. Turn Linux swappiness down to minimal registers:
\`\`\`bash
# Append to /etc/sysctl.conf
vm.swappiness = 1
# Force dynamic swap usage only on absolute memory exhaustions
\`\`\`

#### 3. Diskgroups I/O Scheduler Tweaks
Default OS schedulers like CFQ (Completely Fair Queuing) are designed for desktop drives. Enterprise databases require direct asynchronous execution pipelines without rotational optimization biases. Set block controllers to **deadline** or **noop** configurations:
\`\`\`bash
# Set queuing policies on enterprise data drives (e.g. sdb)
echo "deadline" > /sys/block/sdb/queue/scheduler
# Verify active drive scheduling
cat /sys/block/sdb/queue/scheduler
[noop] [deadline] cfq
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 22, 2026",
    readTime: "7 mins read",
    tags: ["Linux", "Tuning", "HugePages", "Swappiness"],
    bookmarksCount: 224,
    likesCount: 512
  },
  {
    id: "art17",
    title: "DBA Operations Automation: Comprehensive Shell Scripting for Alerts and System Health Checkups",
    category: "Shell Scripting",
    summary: "Production-grade bash scripts to automate active tablespace alerts, tail alert logs for critical errors, and email status digests automatically.",
    content: `A Senior DBA relies on smart bash scripts to safeguard systems before catastrophic outages occur. Automating active tablespace storage scans, checking listener statuses, and parsing background system logs for ORA- errors are fundamental tasks that prevent downtime.

### Automated Tablespace Monitor Script Blueprint

Write the automated shell script to query allocation levels, flagging alarms when thresholds are crossed:
\`\`\`bash
#!/bin/bash
# file: tablespace_monitor.sh
export ORACLE_HOME=/u01/app/oracle/product/19.0.0/dbhome_1
export ORACLE_SID=PROD
export PATH=$PATH:$ORACLE_HOME/bin

THRESHOLD=90
EMAIL="alerts@orahub.com"

# Query storage metrics
sqlplus -s / as sysdba << EOF > /tmp/ts_status.txt
SET FEEDBACK OFF
SET PAGESIZE 0
SELECT tablespace_name || ',' || ROUND(used_percent, 2)
FROM dba_tablespace_usage_metrics;
EXIT;
EOF

# Parse output results
while read -r line; do
    TS_NAME=$(echo "$line" | cut -d',' -f1)
    TS_PCT=$(echo "$line" | cut -d',' -f2)
    
    # Process numeric comparisons securely
    if (( $(echo "$TS_PCT > $THRESHOLD" | bc -l) )); then
        echo "ALERT: Tablespace $TS_NAME has exceeded $THRESHOLD% usage (Current: $TS_PCT%)" | \
        mailx -s "CRITICAL STORAGE: Tablespace $TS_NAME on $HOSTNAME Alert!" "$EMAIL"
    fi
done < /tmp/ts_status.txt
\`\`\`

### Real-Time Alert Log Scanner
Schedule automated scans on Oracle alert logs to instantly trigger warnings on severe operational breakdowns:
\`\`\`bash
#!/bin/bash
# file: alert_log_scanner.sh
ALERT_LOG="/u01/app/oracle/diag/rdbms/prod/PROD/trace/alert_prod.log"
SEARCH_TERM="ORA-"
SAVE_FILE="/tmp/last_scanned_alert.idx"

# Track baseline row index pointer and read increments
if [ ! -f "$SAVE_FILE" ]; then
    wc -l "$ALERT_LOG" | awk '{print $1}' > "$SAVE_FILE"
    exit 0
fi

LAST_ROW=$(cat "$SAVE_FILE")
CURRENT_ROW=$(wc -l "$ALERT_LOG" | awk '{print $1}')

# Evaluate new line intervals only
tail -n +$((LAST_ROW + 1)) "$ALERT_LOG" | grep "$SEARCH_TERM" > /tmp/new_errors.txt

if [ -s /tmp/new_errors.txt ]; then
    mailx -s "DATABASE EXCEPTONS IN HISTLOG ON $HOSTNAME" "alerts@orahub.com" < /tmp/new_errors.txt
fi

echo "$CURRENT_ROW" > "$SAVE_FILE"
\`\`\``,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 20, 2026",
    readTime: "8 mins read",
    tags: ["Automation", "Shell Scripting", "Alerts", "Monitoring"],
    bookmarksCount: 287,
    likesCount: 611
  },
  {
    id: "art18",
    title: "Oracle Cloud Infrastructure (OCI) Transition Playbook: Hybrid Lift-and-Shift to DBaaS",
    category: "OCI Cloud",
    summary: "Detailed architectural steps to migrate on-prem legacy databases to Oracle Cloud autonomous engines or VM database services with minimal downtime.",
    content: `Migrating legacy databases to **Oracle Cloud Infrastructure (OCI)** is an essential step towards modernization. Selecting the correct migration pattern depends on the database size, endian differences between systems, and the acceptable downtime window.

### Cloud Migration Migration Schemes Matrix

| Migration Scheme | Operating System Endian | Database Sizing Constraints | Minimum Downtime Strategy |
|---|---|---|---|
| **1. Data Pump Network Import** | Any (Cross-Platform) | Under 1 Terabyte | ASYNC replication cutover |
| **2. RMAN Duplicate DUPLICATE FROM ACTIVE** | Same (Linux/Linux) | 1-5 Terabytes | Standard incremental sync |
| **3. Cross-Platform Tablespaces (XTTS)** | Cross-Platform (AIX/Solaris to Linux) | Over 5 Terabytes | RMAN backup incremental conversion |

---

### Step-by-Step active RMAN Active Duplication Runbook

This pattern creates a cloned Cloud Base Database Service instance directly over high-speed VPN or FastConnect pipelines using direct TCP block shipping.

#### Step 1: Establish SQL connectivity configurations on local Primary
Open your listener.ora parameters on target Cloud Node, ensuring client TNS registers can communicate:
\`\`\`text
-- file: tnsnames.ora
CLOUD_STANDBY =
  (DESCRIPTION =
    (ADDRESS = (PROTOCOL = TCP)(HOST = 10.0.2.11)(PORT = 1521))
    (CONNECT_DATA =
      (SERVICE_NAME = db_service_cloud)
    )
  )
\`\`\`

#### Step 2: Establish OS Password File coherence
To enable sysdba administrative operations, copy the physical password file (\`orapwprod\`) from local primary environment direct to Cloud DBS Home dbs directory, keeping the secret variables identical.

#### Step 3: Run the incremental execution command from the local nodes
Log into Recovery Manager and start the active block shipping duplication script:
\`\`\`bash
rman target sys/prim_password@prod_primary auxiliary sys/cloud_password@cloud_standby
\`\`
Trigger active cloning:
\`\`\`sql
RMAN> RUN {
    ALLOCATE CHANNEL c1 DEVICE TYPE DISK;
    ALLOCATE CHANNEL c2 DEVICE TYPE DISK;
    ALLOCATE AUXILIARY CHANNEL a1 DEVICE TYPE DISK;
    ALLOCATE AUXILIARY CHANNEL a2 DEVICE TYPE DISK;
    
    DUPLICATE TARGET DATABASE TO cloud_db
        FROM ACTIVE DATABASE
        NOFILENAMECHECK
        SECTION SIZE 10G; -- Enable parallel file channel shipping
}
\`\`\`
RMAN coordinates physical datafile creation, replicates SPFILES, structures control logs, and spins up the Oracle Cloud Database Service instance automatically.`,
    author: {
      name: "Nagendrababu Guda",
      role: "Founder, ORA HUB",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    publishedAt: "May 18, 2026",
    readTime: "10 mins read",
    tags: ["Cloud Migration", "OCI", "DBaaS", "Active Duplication"],
    bookmarksCount: 341,
    likesCount: 712
  }
];

export const DBA_SCRIPTS: DbaScript[] = [
  {
    id: "scr1",
    title: "Real-time Tablespace Storage Consumption & Auto-Extend Analysis",
    category: "Monitoring Scripts",
    description: "Evaluates exact physical tablespace capacity, tracking used bytes, auto-extend parameters, maximum potential sizing, and remaining free space per datafile to prevent sudden transaction crashes.",
    code: `SELECT 
    d.tablespace_name,
    ROUND(d.tot_size, 2) AS total_allocated_mb,
    ROUND(d.tot_size - NVL(f.free_size, 0), 2) AS used_allocated_mb,
    ROUND(NVL(f.free_size, 0), 2) AS free_allocated_mb,
    ROUND((1 - NVL(f.free_size, 0) / d.tot_size) * 100, 2) AS pct_allocated_used,
    ROUND(d.max_size, 2) AS max_potential_extent_mb,
    ROUND((d.tot_size - NVL(f.free_size, 0)) / d.max_size * 100, 2) AS pct_max_potential_used
FROM 
    (SELECT 
         tablespace_name, 
         SUM(bytes)/1024/1024 AS tot_size,
         SUM(CASE WHEN maxbytes < bytes THEN bytes ELSE maxbytes END)/1024/1024 AS max_size 
     FROM dba_data_files 
     GROUP BY tablespace_name) d
LEFT JOIN
    (SELECT tablespace_name, SUM(bytes)/1024/1024 AS free_size 
     FROM dba_free_space 
     GROUP BY tablespace_name) f
ON d.tablespace_name = f.tablespace_name
WHERE d.tablespace_name NOT IN ('SYSTEM', 'SYSAUX')
ORDER BY pct_max_potential_used DESC;`,
    explanation: [
      "DBA_DATA_FILES: Aggregates active physically allocated block parameters on disk.",
      "DBA_FREE_SPACE: Isolates vacant block extents that have not yet been claimed by tables or indexes.",
      "SUM(CASE... maxbytes): Calculates the absolute physical ceiling of auto-extend configurations.",
      "pct_max_potential_used: The most important metric — shows actual risk of disk space exhaustion even with auto-extend enabled."
    ],
    tips: "Set tablespace monitoring warning triggers at 85% and critical triggers at 92% of the max_potential_extent_mb rather than simple 'pct_allocated_used' to eliminate false pager alarms.",
    tags: ["Storage", "Tablespaces", "Disk Sizing", "Monitoring"],
    downloadsCount: 1420
  },
  {
    id: "scr2",
    title: "Force Kill Inactive & Blocking Sessions With SQL Command Generator",
    category: "Session Kill Scripts",
    description: "Identifies system task locks and cascading session blockage structures, detailing target database processes (SPIDs), active machine nodes, wait times, and automatically outputs the correct ALTER SYSTEM SQL command string to instantly resolve production lockups.",
    code: `SELECT 
    s.blocking_session AS blocker_sid,
    sb.username AS blocker_username,
    sb.machine AS blocker_machine,
    s.sid AS blocked_sid,
    s.username AS blocked_username,
    s.machine AS blocked_machine,
    s.seconds_in_wait AS block_wait_seconds,
    s.event AS block_wait_event,
    -- Safely generate multi-instance RAC session terminate syntax
    'ALTER SYSTEM KILL SESSION ''' || s.blocking_session || ',' || sb.serial# || ',@' || sb.inst_id || ''' IMMEDIATE;' AS kill_blocker_syntax
FROM 
    gv$session s
JOIN 
    gv$session sb ON s.blocking_session = sb.sid AND s.inst_id = sb.inst_id
WHERE 
    s.blocking_session IS NOT NULL
ORDER BY 
    s.seconds_in_wait DESC;`,
    explanation: [
      "gv$session: Global RAC catalog mapping containing active session states across all instances.",
      "blocking_session: Identifies root SID holding uncommitted lock resources.",
      "seconds_in_wait: pinpoints exactly how long secondary threads have compiled in queue.",
      "kill_blocker_syntax: Compiles the precise SQL containing SID, Serial Number, and Instance ID to safely purge the hanging state."
    ],
    tips: "Always trace matching OS processes (V$PROCESS.SPID) and complete a quick transaction sanity check before terminating critical back-end batch operations to prevent messy rolledback recovery periods.",
    tags: ["Sessions", "Locking", "RAC", "Administration"],
    downloadsCount: 1105
  },
  {
    id: "scr3",
    title: "Verify RMAN Physical Backup Structural Integrity & Corruption Check",
    category: "RMAN Scripts",
    description: "Checks physical database file blocks for logical and physical structural corruption, auditing backup media layers and logging issues within V$DATABASE_BLOCK_CORRUPTION dynamic views without fabricating empty backups.",
    code: `# STEP 1: Execute this command inside the RMAN CLI shell
rman target /
RMAN> BACKUP VALIDATE CHECK LOGICAL DATABASE ARCHIVELOG ALL;

# STEP 2: Query this SQL view in SQL*Plus to locate physical or mathematical anomalies
SELECT 
    file#, 
    block#, 
    blocks, 
    corruption_change#, 
    corruption_type, 
    con_id 
FROM 
    v$database_block_corruption
ORDER BY 
    file#, block#;`,
    explanation: [
      "RMAN VALIDATE: Parses block checksums physically to match metadata expectations.",
      "CHECK LOGICAL: Evaluates inner block logical headers to locate subtle memory corruptions.",
      "V$DATABASE_BLOCK_CORRUPTION: Oracle system view indexing any corrupted byte vectors detected during analysis.",
      "con_id: Multitenant Container database mapping index supporting pluggable environments."
    ],
    tips: "If block corruption is detected, do not panic. Use RMAN's surgical recovery command: 'BLOCKRECOVER DATAFILE <file> BLOCK <block>;' to restore block health from valid historical backups and redo files.",
    tags: ["RMAN", "Backup", "Block Corruption", "Disaster Recovery"],
    downloadsCount: 1680
  },
  {
    id: "scr4",
    title: "Active Data Guard Redo Shipping and Recovery Rate Monitor",
    category: "Data Guard Scripts",
    description: "Monitors real-time synchronisation progress across primary and standby servers, calculating log shipping lag, standby apply rates, and estimated RTO/RPO stats during standby processing.",
    code: `SELECT 
    name, 
    value AS lag_formatted, 
    time_computed, 
    datum_time,
    CASE 
        WHEN name = 'apply lag' AND TO_DSINTERVAL(value) > INTERVAL '00:15:00' THEN 'CRITICAL - STALL'
        WHEN name = 'transport lag' AND TO_DSINTERVAL(value) > INTERVAL '00:05:00' THEN 'WARNING - GAP'
        ELSE 'SYNCHRONIZED'
    END AS sync_status
FROM 
    v$dataguard_stats 
WHERE 
    name IN ('transport lag', 'apply lag', 'estimated startup time')
UNION ALL
SELECT 
    'MRP Active Redo Thread' AS name,
    TO_CHAR(sequence#) AS lag_formatted,
    TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') AS time_computed,
    NULL AS datum_time,
    status AS sync_status
FROM 
    v$managed_standby
WHERE 
    process = 'MRP0';`,
    explanation: [
      "v$dataguard_stats: Standard Oracle view recording high-resolution transfer logs.",
      "TO_DSINTERVAL: Normalizes character lag text into logical intervals for math comparison.",
      "v$managed_standby MRP0: Tracks the physical Managed Recovery Process, validating if Standby Redo Apply is actively running."
    ],
    tips: "If apply lag is rising but transport lag is near zero, try setting parallel apply threads: 'ALTER DATABASE RECOVER MANAGED STANDBY DATABASE DISCONNECT USING CURRENT LOGFILE PARALLEL 16;' to saturate stand-by hardware cycles.",
    tags: ["Data Guard", "Replication", "Standby Sync", "Disaster Recovery"],
    downloadsCount: 955
  },
  {
    id: "scr5",
    title: "Advanced SQL Execution Plan Degrade Analyzer & Top Consumer Query Pinpointer",
    category: "Performance Scripts",
    description: "Identifies degrading SQL plans and top resource-consuming queries in the Shared Pool. Pinpoints queries with anomalous CPU spikes, intensive physical disk I/O, or high buffer gets, providing the dynamic SQL_ID to display DBMS_XPLAN tracking.",
    code: `SELECT * FROM (
    SELECT 
        sql_id,
        child_number,
        plan_hash_value,
        executions,
        ROUND(elapsed_time/1000000, 2) AS total_elapsed_sec,
        ROUND((elapsed_time/1000000)/NVL(NULLIF(executions,0),1), 4) AS avg_elapsed_sec,
        buffer_gets,
        ROUND(buffer_gets/NVL(NULLIF(executions,0),1), 2) AS avg_buffer_gets,
        disk_reads,
        sql_text
    FROM 
        v$sql
    WHERE 
        parsing_schema_name NOT IN ('SYS', 'SYSTEM', 'SYSAUX')
        AND executions > 0
    ORDER BY 
        avg_elapsed_sec DESC, buffer_gets DESC
) WHERE ROWNUM <= 10;

-- Displays the full detailed execution plan, actual execution steps, and active optimizer notes
-- SELECT * FROM TABLE(dbms_xplan.display_cursor('&sql_id', 0, 'ADVANCED ALLSTATS LAST'));`,
    explanation: [
      "v$sql: Contains in-depth metadata about all parsed executions compiled in the Library Cache.",
      "plan_hash_value: Represents the active execution path. If this value shifts on identical SQL_IDs, a plan regression has occurred.",
      "buffer_gets: High values mean excessive physical block lookup operations (look for missing indexes).",
      "dbms_xplan.display_cursor: Generates detailed execution maps showing exactly where full table scans occur."
    ],
    tips: "Use SQL Plan Baselines or DBMS_SPM to freeze known-good plans when a query suddenly starts executing slowly due to bad optimizer stats.",
    tags: ["Performance", "SQL Tuning", "Execution Plan", "AWR"],
    downloadsCount: 1515
  },
  {
    id: "scr6",
    title: "RAC Cache Fusion Cluster Interconnect Wait & Latency Diagnostics",
    category: "Performance Scripts",
    description: "Evaluates interconnect traffic, network package synchronisation delays, and inter-instance Cache Fusion wait-states inside RAC (Real Application Clusters) structures to pinpoint clustered network overhead.",
    code: `SELECT 
    inst_id,
    event,
    total_waits,
    time_waited_micro,
    ROUND(time_waited_micro / total_waits / 1000, 2) AS avg_wait_ms
FROM 
    gv$system_event
WHERE 
    event IN (
        'gc current block 2-way',
        'gc current block 3-way',
        'gc cr block 2-way',
        'gc cr block 3-way',
        'gc current grant 2-way',
        'gc cr grant 2-way'
    )
ORDER BY 
    avg_wait_ms DESC;`,
    explanation: [
      "gv$system_event: Dynamic cluster-wide metrics compiling cumulative system-wide wait-states.",
      "gc current/cr block 2-way/3-way: Cache Fusion events tracking block exchange rates between node memories.",
      "avg_wait_ms: Calculated latency - speeds exceeding 2.5ms typically suggest private network saturation or configuration flaws."
    ],
    tips: "Ensure private network interconnect cards utilize Jumbo Frames with maximum MTU=9000. Ensure 'UDP' network protocols are explicitly prioritized in cluster network setups.",
    tags: ["RAC", "Cache Fusion", "Cluster Interconnect", "Performance"],
    downloadsCount: 890
  },
  {
    id: "scr7",
    title: "Redo Log Switching Frequency & Checkpoint Writer Optimization Analysis",
    category: "Health Check Scripts",
    description: "Analyzes historical database Redo Log switching frequency per hour across typical operational logs. Identifies suboptimal thread sizing causing aggressive checkpoints and intensive disk IO bottlenecks.",
    code: `SELECT 
    TO_CHAR(first_time, 'YYYY-MM-DD HH24') AS switch_hour,
    COUNT(*) AS switch_count,
    ROUND(COUNT(*) * 3, 2) AS avg_redo_size_mb_per_hour, -- Adjust multiplier to match active redo sizing
    CASE 
        WHEN COUNT(*) > 6 THEN 'CRITICAL: Sizing too small, checkpoint storm hazard!'
        WHEN COUNT(*) < 2 THEN 'OPTIMAL: Sizing appropriate'
        ELSE 'STABLE'
    END AS database_status
FROM 
    v$log_history
WHERE 
    first_time > SYSDATE - 7
GROUP BY 
    TO_CHAR(first_time, 'YYYY-MM-DD HH24')
ORDER BY 
    switch_hour DESC;`,
    explanation: [
      "v$log_history: Records historical transactions archive switches.",
      "switch_count: High counts per hour force intense background CKPT disk flushes, causing extreme IO bottlenecks.",
      "checkpoint storm: Occurs when log switching is triggered too frequently (ideal log survival duration is 25-40 minutes)."
    ],
    tips: "For major enterprise applications, target redos configured at 2GB to 4GB sizes, keeping hourly logs switches to 2 or 3 times to optimize DBWn background writes.",
    tags: ["Redo Logs", "Checkpointing", "Performance", "Health Check"],
    downloadsCount: 1040
  }
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: "int_q_1",
    question: "How do you resolve ORA-00257: archiver error. Connect internal only, until freed?",
    category: "Oracle DBA",
    difficulty: "Intermediate",
    answerSummary: "Occurs when the Fast Recovery Area (FRA) or archive log directory fills up, preventing the database from writing redo logs.",
    detailedAnswer: "When FRA is full, the database hangs because the LGWR process cannot shift to active online redo logs until the archived logs are written to disk.\n\n### Step-by-Step Resolution:\n1. Log in via OS authentication:\n`$ sqlplus / as sysdba`\n2. Track space consumption in the current FRA:\n`SELECT * FROM v$recovery_area_usage;`\n3. If storage is full, temporarily add more space to the recovery area dynamically:\n`ALTER SYSTEM SET db_recovery_file_dest_size=100G SCOPE=BOTH;`\n4. Connect to the RMAN console to clear out older archived redo logs safely:\n`$ rman target /`\n`RMAN> CROSSCHECK ARCHIVELOG ALL;`\n`RMAN> DELETE EXPIRED ARCHIVELOG ALL;`\n`RMAN> DELETE NOPROMPT ARCHIVELOG UNTIL TIME 'sysdate-1';`"
  },
  {
    id: "int_q_2",
    question: "What is Cache Fusion in Oracle RAC, and how does it optimize clustering transactions?",
    category: "RAC",
    difficulty: "Advanced",
    answerSummary: "The mechanism in Oracle Real Application Clusters that directly transfers data blocks between instances via a high-speed private interconnect.",
    detailedAnswer: "In Oracle RAC, Cache Fusion transfers data blocks between instance memory caches using high-speed private network interconnects, bypassing slow physical disk writes.\n\n### Key Components:\n- **GCS (Global Cache Service)**: Orchestrates database block locks, ensuring consistent transactional reads across active clustering systems.\n- **GES (Global Enqueue Service)**: Maintains shared resource lock registrations across clustering instances.\n\nCache Fusion allows transactions running on Instance B to quickly fetch cached rows from Instance A, enabling high performance across clustering systems."
  },
  {
    id: "int_q_3",
    question: "Describe the differences between hard parse and soft parse in Oracle SQL execution.",
    category: "SQL",
    difficulty: "Beginner",
    answerSummary: "A hard parse generates a complete execution plan from scratch, while a soft parse reuses plans cached in the Shared Pool.",
    detailedAnswer: "### Parsing Workflows:\n1. **Hard Parse**: Occurs when a SQL query is loaded for the first time. The Optimizer validates syntax, checks privileges, evaluates indexes, and generates execution paths from scratch. This is CPU-intensive and requires Shared Pool allocations.\n2. **Soft Parse**: Occurs when Oracle locates matching, fully-parsed query plans in the Shared Pool Library Cache.\n\n### Optimization Tips:\nAlways use bind variables to ensure identical SQL query syntax across transactions, enabling maximum plan reuse and soft parses."
  }
];

export const TROUBLESHOOTING_SCENARIOS: TroubleshootingScenario[] = [
  {
    id: "ts_1",
    title: "Critical Production Outage: Database Archiver Hang (ORA-00257)",
    severity: "Critical",
    category: "Archive Log Storage",
    description: "The primary transaction database is completely frozen, rejecting incoming connections and throwing archive storage errors.",
    problem: "Transactions are blocked because the system cannot archive redo logs, completely halting the DBWR and LGWR write threads.",
    rootCause: "The Fast Recovery Area (FRA) reached 100% capacity due to high transaction volumes and a temporary backup channel failure.",
    troubleshootingSteps: [
      "Check active storage consumption in the FRA: SELECT name, space_limit, space_used FROM v$recovery_file_dest;",
      "Review the DB alert log for corresponding ORA-00257 and ORA-19809 storage errors.",
      "Access the RMAN prompt to clean up older, successfully backed up archived log records."
    ],
    resolutionCode: `-- Check space utilization in the FRA
SELECT * FROM v$recovery_area_usage;

-- Dynamically increase the FRA storage allocation to temporarily resume transactions
ALTER SYSTEM SET db_recovery_file_dest_size = 80G SCOPE=BOTH;

-- Within RMAN, audit and delete obsolete log files
-- RMAN> CROSSCHECK ARCHIVELOG ALL;
-- RMAN> DELETE NOPROMPT OBSOLETE;`,
    resolution: "Increased FRA capacity to 80GB, cleared expired log records via RMAN, and restored transaction capabilities.",
    preventionTips: [
      "Implement automated scripts to monitor FRA space and send alerts when usage exceeds 80%.",
      "Configure automated rolling RMAN backup schedules to clean up archived logs frequently."
    ]
  },
  {
    id: "ts_2",
    title: "Database Performance Degraded: Latches & Cache Buffer Chain Contention",
    severity: "Major",
    category: "Memory Tuning",
    description: "Multi-user transactions are experiencing severe delays with heavy 'latch: cache buffers chains' waits.",
    problem: "Highly concurrent queries are requesting the same memory blocks simultaneously, causing significant wait states.",
    rootCause: "Sub-optimal SQL execution paths are performing extensive index scans on a concentrated set of table rows, creating hot blocks in the buffer cache.",
    troubleshootingSteps: [
      "Identify the wait states: SELECT event, count(*) FROM v$session WHERE status='ACTIVE' GROUP BY event;",
      "Find the exact block numbers experiencing contention: SELECT hladdr, file#, dbablk FROM x$bh WHERE state=1;",
      "Locate the high-impact SQL statement: SELECT sql_id, sql_text FROM v$sql WHERE sql_id = 'blocking_sql_id';"
    ],
    resolutionCode: `-- Check the high-impact SQL statements in cache
SELECT sql_id, elapsed_time, executions, buffer_gets 
FROM v$sqlstats 
ORDER BY buffer_gets DESC;`,
    resolution: "Rebuilt composite indexes, modified queries to use bind variables, and added physical partition parameters to distribute row requests.",
    preventionTips: [
      "Avoid nested loops and full storage checks on highly active transactional tables.",
      "Partition high-volume tables to distribute concurrent row operations across separate data storage areas."
    ]
  }
];

export const DOWNLOAD_MATERIALS: DownloadMaterial[] = [
  {
    id: "dl1",
    title: "Oracle DBA Complete SGA & PGA Memory Architecture Reference",
    type: "Architecture Diagram",
    description: "High-resolution architectural breakdown detailing memory maps (SGA, PGA, Shared Pool, Library Cache) and processing flows.",
    fileSize: "4.8 MB",
    downloadsCount: 3145,
    dateAdded: "April 15, 2026"
  },
  {
    id: "dl2",
    title: "100+ Production-Grade SQL and PL/SQL Diagnostic Cheat Sheets",
    type: "Cheat Sheet",
    description: "Quick-reference PDF covering monitoring scripts, locks, blocking queries, performance tuning, and ASM disk metrics.",
    fileSize: "2.1 MB",
    downloadsCount: 5892,
    dateAdded: "May 02, 2026"
  },
  {
    id: "dl3",
    title: "Oracle DBA Core Switchover and Failover Checklist",
    type: "Checklist",
    description: "Standard operating procedure for performing controlled Switchover and Failover operations in Oracle Active Data Guard.",
    fileSize: "1.2 MB",
    downloadsCount: 2241,
    dateAdded: "May 10, 2026"
  }
];

export const FORUM_THREADS: ForumPost[] = [
  {
    id: "t1",
    title: "Best practice for setting PROCESSES and SESSIONS in Oracle 19c?",
    authorName: "Ramesh Sharma",
    authorRole: "Senior DBA, Tata Systems",
    authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?fit=facearea&facepad=2&w=256&h=256&q=80",
    content: "We are migrating our core CRM database to Oracle 19c on Linux. We expect up to 2000 concurrent application server connections. Should we enable shared servers, or is a dedicated connection model with connection pooling preferred? What is the recommended formula to calculate SESSIONS from PROCESSES in 19c?",
    category: "Oracle DBA",
    createdAt: "May 20, 2026",
    upvotes: 24,
    commentsCount: 2,
    comments: [
      {
        id: "c1",
        authorName: "Nagendrababu Guda",
        authorRole: "Founder, ORA HUB",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80",
        content: "In Oracle 19c, dedicated servers are highly recommended when paired with an app-tier connection pool (e.g., UCP or HikariCP). Shared servers add unnecessary latency overhead for fast, short transactions. The default relationship in 19c is: SESSIONS = (1.5 * PROCESSES) + 22. If you expect 2000 active execution threads, configure PROCESSES=2500, setting SESSIONS to 3772 to handle background workers and administrative sessions safely.",
        createdAt: "May 21, 2026",
        upvotes: 18
      },
      {
        id: "c2",
        authorName: "Marc Vasseur",
        authorRole: "DB Architect, Orange Cloud",
        authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?fit=facearea&facepad=2&w=256&h=256&q=80",
        content: "Completely agree with Nagendrababu. Connection pool recycling and setting OCI network MTUs will provide much better throughput than configuring legacy shared dispatcher processes.",
        createdAt: "May 22, 2026",
        upvotes: 9
      }
    ]
  },
  {
    id: "t2",
    title: "Solving ASM Disk group mount failures after storage array migration",
    authorName: "Samantha Miller",
    authorRole: "Infrastructure Engineer",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=facearea&facepad=2&w=256&h=256&q=80",
    content: "After migrating our storage array volumes to new hardware, our +DATA ASM disk group fails to mount. ASM outputs error: ORA-15032: not all alterations performed. How can I safely verify disk headers without modifying configurations?",
    category: "RAC",
    createdAt: "May 23, 2026",
    upvotes: 15,
    commentsCount: 1,
    comments: [
      {
        id: "c3",
        authorName: "Nagendrababu Guda",
        authorRole: "Founder, ORA HUB",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80",
        content: "You should run the command: 'kfed read <disk_path>' to inspect the ASM block headers. This utility is located in your Grid Home directory under bin/. Verify if the signature block parses as 'kfbh.type: 1 (KFBTYP_DISKHEAD)'. If the header is corrupt or cleared, verify if the new storage volume layout matches the layout of your original database files.",
        createdAt: "May 24, 2026",
        upvotes: 12
      }
    ]
  }
];

// Dynamically replace Nagendrababu Guda's photos everywhere in the data with the new founderPhoto
BLOG_ARTICLES.forEach(art => {
  if (art.author && art.author.name === "Nagendrababu Guda") {
    art.author.avatar = founderPhoto;
  }
});

FORUM_THREADS.forEach(thread => {
  if (thread.authorName === "Nagendrababu Guda") {
    thread.authorAvatar = founderPhoto;
  }
  if (thread.comments) {
    thread.comments.forEach(comment => {
      if (comment.authorName === "Nagendrababu Guda") {
        comment.authorAvatar = founderPhoto;
      }
    });
  }
});

