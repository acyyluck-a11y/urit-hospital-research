const ALL_PROVINCES = [
  "北京", "上海", "天津", "重庆", "河北", "山西", "内蒙古", "辽宁", "吉林", "黑龙江",
  "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北", "湖南", "广东",
  "广西", "海南", "四川", "贵州", "云南", "西藏", "陕西", "甘肃", "青海", "宁夏", "新疆"
];

const NOVEMBER_PROJECTS = [
  {
    province: "内蒙古", scope: "province", name: "2027年重点研发和成果转化计划（社会公益领域）",
    department: "内蒙古自治区科学技术厅", status: "open", statusLabel: "即将截止",
    deadline: "2026-11-22 16:00", verifiedAt: "2026-11-21",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "公开指南方向1101至1104明确列出四类疾病",
    applicant: "由内蒙古自治区企事业单位牵头；区外单位可合作参与。具体负责人条件和单位审核节点须核对完整指南。",
    direction: "恶性肿瘤精准诊疗、心脑血管疾病、呼吸系统疾病、内分泌与代谢性疾病防治技术研究。",
    collaboration: "已临近截止，仅适合已完成主要准备且仍能通过单位审核的团队。医院可联合科研院所、企业开展研究，须覆盖所选指南任务。",
    url: "https://ist.cpu.edu.cn/info/1075/26551.htm", sourceLabel: "查看中国药科大学公开转发及指南",
    extraSources: [{label: "自治区科技厅原通知", url: "https://kjt.nmg.gov.cn/kjdt/tzgg/202610/t20261013_2964272.html"}]
  },
  {
    province: "内蒙古", scope: "province", name: "2027年度内蒙古自治区自然科学基金",
    department: "内蒙古自治区科学技术厅", status: "open", statusLabel: "即将截止",
    deadline: "2026-11-22 24:00", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "基础研究项目；具体医学选题须核对类别指南，不作慢病定向认定",
    applicant: "通过区内自然科学基金依托单位申报，不受理个人直接申请；学历、职称、年龄和在研限项按类别执行。",
    direction: "医学相关基础研究团队可结合前期成果核对学科与项目类别；重点、部分青年类别另需科技查新报告。",
    collaboration: "11月22日24:00为申请人填报及依托单位审核提交截止；12月2日为主管单位推荐截止，不能当作个人申报截止。须先确认院内窗口仍开放。",
    url: "https://kjj.ordos.gov.cn/kjgz_129901/202611/t20261106_2091699.html", sourceLabel: "查看科技局申报说明"
  },
  {
    province: "江苏", scope: "province", name: "2026年度常州市科技计划：基础研究专项（卫健领域社会资金资助项目）",
    department: "常州市科学技术局、常州市卫生健康委员会", status: "open", statusLabel: "申报中",
    deadline: "2026-11-25 17:00", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "以具体指南为准，不能将医疗领域通用方向视为慢病定向资助",
    applicant: "常州市符合指南及推荐限额的医疗卫生单位；负责人须为正式在职人员，具中级以上职称或相关专业硕士以上学位。",
    direction: "围绕临床与转化中的科学问题开展目标导向基础研究，突出机制、原理和方法；不宜按一般产品开发或示范推广项目申报。",
    collaboration: "首次提交11月25日17:00截止；12月15日17:00仅为退回材料补正节点。本项目含企业专项，合作及成果条款须逐项核对。",
    url: "https://www.changzhou.gov.cn/gi_news/795179384996403"
  },
  {
    province: "内蒙古", scope: "province", name: "2026年度公立医院科研联合基金科技项目",
    department: "内蒙古医学科学院", status: "open", statusLabel: "须确认医院资格", conditional: true,
    deadline: "2026-11-25 18:00（依托单位提交）", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "临床科研综合领域，具体疾病方向以申报指南为准",
    applicant: "符合依托及出资条件的区内公立医院在职在岗人员；拟申报预算总额受单位出资额度限制，不是所有医院均可直接申报。",
    direction: "临床需求性基础研究、前沿技术开发应用、成果转化及卫生健康管理；分重大、重点、青年和一般项目。",
    collaboration: "所列为依托单位最终提交时间，个人截止需向医院确认。合作单位不超过3家；涉及人或动物研究须提交伦理批件。",
    url: "https://www.nmgyy.cn/info/5767.html"
  },
  {
    province: "全国通用", scope: "national", name: "脑科学与类脑研究国家科技重大专项2027年度第一批项目",
    department: "国家自然科学基金委员会", status: "open", statusLabel: "申报中",
    deadline: "2026-12-04 16:00", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "脑科学专项，不等同于四大慢病重大专项",
    applicant: "符合指南的科研院所、高校、企业等独立法人；内地单位须在2025年10月1日前注册。负责人须具高级职称或博士学位，医院资格须逐项核对。",
    direction: "围绕脑科学与类脑研究指南组织团队，整体覆盖相应方向的研究内容和考核指标；具体任务请登录国科管系统查看。",
    collaboration: "单位申报12月4日16:00截止，12月8日为推荐单位确认截止。联合团队须签署任务、经费及知识产权协议，并核对联合限项。",
    url: "https://sbm.pumc.edu.cn/docs/2026-10/b781041bece04caea71b9a2813df27bc.pdf", sourceLabel: "查看医科院公开的申报通知（PDF）"
  },
  {
    province: "全国通用", scope: "national", name: "2026年度肝脏结节多模态超声全流程诊疗路径优化专项研究",
    department: "国家卫生健康委医药卫生科技发展研究中心", status: "open", statusLabel: "申报中",
    deadline: "2026-12-09 17:00", verifiedAt: "2026-11-21",
    themes: ["癌症"], themeBasis: "指南明确包含肝细胞癌分层决策及肝癌预后研究",
    applicant: "大陆地市级（含）以上三级医疗卫生机构，独立法人且2025年12月31日前注册；负责人具高级职称或博士学位，年龄及限项按指南执行。",
    direction: "肝脏结节超声数据库、诊断路径验证、肝细胞癌术前分层、肝癌治疗决策与预后模型，共4个方向。",
    collaboration: "可独立或联合申报，周期2年。属于科技发展中心组织的临床科研项目，并非四大慢病国家重大专项；项目级别认定请咨询医院科研部门。",
    url: "https://www.dcmst.org.cn/xinxigongkai/457.htm",
    extraSources: [{label: "完整申报指南（PDF）", url: "https://www.dcmst.org.cn/u/cms/dcmst/202611/02193827ypak.pdf"}]
  },
  {
    province: "全国通用", scope: "national", name: "2026年度基于多模态影像技术的胰腺疾病规范化诊疗体系建设研究",
    department: "国家卫生健康委医药卫生科技发展研究中心", status: "open", statusLabel: "申报中",
    deadline: "2026-12-09 17:00", verifiedAt: "2026-11-21",
    themes: ["癌症"], themeBasis: "部分方向涉及胰腺肿瘤与囊性病变风险分层，并非所有胰腺疾病均属癌症",
    applicant: "大陆地市级（含）以上三级医疗卫生机构，独立法人且2025年12月31日前注册；负责人须具高级职称或博士学位，并满足年龄、投入时间和限项要求。",
    direction: "胰腺疾病影像诊断、病理分型与风险分层、超声内镜全流程管理等多中心真实世界研究。",
    collaboration: "共5个方向，周期3年，可联合协作单位申报。属于科技发展中心临床科研项目，不等同于国家重大专项；须具备对应诊疗与病例数据基础。",
    url: "https://www.dcmst.org.cn/xinxigongkai/456.htm",
    extraSources: [{label: "完整申报指南（PDF）", url: "https://www.dcmst.org.cn/u/cms/dcmst/202611/02193011yro7.pdf"}]
  },
  {
    province: "广东", scope: "province", name: "2026年度粤港科技创新联合资助专题",
    department: "广东省科学技术厅、香港创新科技署", status: "open", statusLabel: "申报中",
    deadline: "2026-12-11 17:00", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "生物医药与健康领域合作；不作具体慢病定向认定",
    applicant: "广东注册独立法人创新主体联合指南认可的香港科研机构；至少有一家粤港企业参与，内地企业自筹经费须达到指南要求。医院牵头资格需确认。",
    direction: "生物医药与健康、创新中药等领域的联合技术研发与成果产业化；医院可评估已有粤港临床科研合作基础。",
    collaboration: "粤港双方须分别申报同一项目，单方申报无效。广东申报12月11日17:00截止，12月18日是主管部门推荐节点。",
    url: "https://www.shanwei.gov.cn/swskxjsj/attachment/0/90/90522/1306166.pdf", sourceLabel: "查看广东省科技厅通知及指南（PDF）"
  },
  {
    province: "全国通用", scope: "national", name: "2026年度基于真实世界的难治性类风湿关节炎联合治疗策略优选研究",
    department: "国家卫生健康委医药卫生科技发展研究中心", status: "open", statusLabel: "申报中",
    deadline: "2026-12-16 17:00", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "风湿免疫方向，不纳入四大慢病主题标签",
    applicant: "符合指南的医疗卫生机构及正式任职医务、科研人员；负责人须具高级职称或博士学位，原则上不超过60周岁，须满足中心项目限项要求。",
    direction: "多中心、前瞻性、非干预性队列，比较难治性类风湿关节炎联合治疗的疗效、安全性及药物经济学。",
    collaboration: "周期3年，可独立或联合申报，须先完成单位及个人平台注册审核。属于中心临床科研项目，立项级别以医院认定为准。",
    url: "https://www.dcmst.org.cn/xinxigongkai/458.htm",
    extraSources: [{label: "完整申报指南（PDF）", url: "https://www.dcmst.org.cn/u/cms/dcmst/202611/04175858z8n6.pdf"}]
  },
  {
    province: "山西", scope: "province", name: "山西省地方高发病防治研究省科技重大专项2026年度项目",
    department: "山西省卫生健康委员会", status: "open", statusLabel: "申报中",
    deadline: "2026-12-25 17:30", verifiedAt: "2026-11-21",
    themes: [], themeBasis: "具体病种任务需核对附件，不仅凭地方高发病名称贴慢病标签",
    applicant: "具临床应用资质或属于医疗卫生机构的申报单位；须有研究基础、配套资金和组织能力，鼓励符合条件企业及产学研联合体参与。",
    direction: "本批发布3项技术攻关任务，须整体覆盖所选项目全部研究内容和指标，不能自行替换为一般临床选题。",
    collaboration: "线上12月25日17:30截止。原通知纸质受理结束年份写为2027年，存在跨年表述，须向主管部门核实，不据此延长线上申报期限。",
    url: "https://wjw.shanxi.gov.cn/zfxxgk/fdzdgknr/gggs/202611/t20261112_10258421.shtml"
  }
];

const OCTOBER_PROJECTS = [
  {
    province: "全国通用", scope: "national",
    name: "2026年度国家自然科学基金专项项目：人工智能驱动的疾病相关肠道微生态失衡识别与因果机制研究",
    department: "国家自然科学基金委员会",
    status: "watch", statusLabel: "10月22日开放", opensAt: "2026-10-22 00:00",
    deadline: "2026-10-28 16:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "代谢性疾病"], themeBasis: "公开研究方向明确相关",
    applicant: "通过国家自然科学基金依托单位申报；负责人资格、限项及合作单位要求须登录科学基金系统核对完整指南。",
    direction: "结直肠癌、糖尿病等相关肠道微生态失衡，结合多组学、人工智能与队列研究开展识别、因果机制及干预研究。",
    collaboration: "系统受理为10月22日至28日16:00。医院可评估临床队列、样本检测、患者分层和机制验证基础；各单位内部截止通常更早。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/142654.html",
    extraSources: [
      {label: "申报时间：桂林医科大学通知", url: "https://www.glmu.edu.cn/kjc/info/1080/3685.htm"},
      {label: "公开研究方向：中国科大通知", url: "https://www.ustc.edu.cn/info/1362/25808.htm"}
    ]
  },
  {
    province: "广东", scope: "province",
    name: "2026年度广东省基础与应用基础研究基金省企联合基金：公共卫生与医药健康领域（第二批）",
    department: "广东省基础与应用基础研究基金委员会",
    status: "open", statusLabel: "申报中",
    deadline: "2026-10-19 17:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "代谢性疾病"], themeBasis: "万孚联合基金指南明确相关",
    applicant: "广东省基金依托单位的全职科研人员；万孚联合基金面向广东省医疗机构，一般项目需中级及以上职称或博士学位，重点项目另有职称及项目经历要求。",
    direction: "可重点核对肿瘤标志物、冠脉支架再狭窄预测、糖尿病连续监测、妊娠期糖尿病风险预测，以及人工智能体液细胞识别等具体指南方向。",
    collaboration: "本批包含万孚、中微联合基金，须逐项对照指南。医院与企业合作前应核对成果和知识产权条款，不能将该基金理解为对所有企业开放的通用合作项目。",
    url: "https://www.yunfu.gov.cn/yfkjj/gkmlpt/content/2/2041/post_2041005.html",
    sourceLabel: "查看云浮市科技局转载通知",
    extraSources: [{label: "万孚联合基金指南（PDF）", url: "https://www.yunfu.gov.cn/yfkjj/attachment/0/135/135602/2041005.pdf"}]
  },
  {
    province: "山西", scope: "province",
    name: "2026年度山西省中医药科研课题：重大疑难疾病中医药防治方向",
    department: "山西省卫生健康委员会",
    status: "watch", statusLabel: "10月8日开放", opensAt: "2026-10-08 00:00",
    deadline: "2026-10-15 17:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "代谢性疾病"], themeBasis: "通知重点方向明确相关",
    applicant: "山西省注册满1年的独立法人单位；负责人须具有高级职称或博士学位，并有主持或作为前3名参与省级及以上项目的经历。",
    direction: "重大疑难疾病中医药防治，涉及心脑血管、恶性肿瘤、代谢性疾病等。医院可围绕中医药临床疗效、机制及客观评价指标组织研究。",
    collaboration: "10月8日至15日系统填报；每单位限报3项，合作单位不超过1家。注意配套经费要求：非企业不少于1:1，企业不少于1:2。",
    url: "https://wjw.shanxi.gov.cn/tzgg/gsgg/202609/t20260929_10229169.shtml"
  },
  {
    province: "北京", scope: "province",
    name: "2026年度北京市自然科学基金第四批项目暨第三批联合基金项目储备",
    department: "北京市自然科学基金委员会办公室",
    status: "watch", statusLabel: "10月9日开放", opensAt: "2026-10-09 00:00",
    deadline: "2026-10-26 16:00", verifiedAt: "2026-10-03",
    themes: ["癌症"], themeBasis: "指南中的肿瘤方向",
    applicant: "通过北京市自然科学基金依托单位申报，负责人条件依项目类别执行；尚未完成依托单位注册的单位须注意10月12日16:00注册节点。",
    direction: "肿瘤免疫治疗中的T细胞命运调控与自动化实验，以及胆管癌异质性背景下的胆道活检取样等。须在联合基金指定指南范围内选题。",
    collaboration: "申请人10月26日16:00前提交，依托单位10月27日16:00前审核推荐。本次为项目储备，不等同于立项；须先确认医院是否具备依托资格及指南匹配性。",
    url: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202609/t20260929_4885657.html",
    extraSources: [{label: "联合基金项目指南（PDF）", url: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202609/P020260929604290537431.pdf"}]
  },
  {
    province: "广西", scope: "province",
    name: "2026年度广西医疗卫生适宜技术开发与推广应用项目（已完成前置审批团队）",
    department: "广西壮族自治区卫生健康委员会 / 桂林医科大学第二附属医院公开通知",
    status: "watch", statusLabel: "须核实院内资格", conditional: true,
    deadline: "2026-10-08（该院电子材料）", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "通知明确列出四类慢病",
    applicant: "该院公开通知要求负责人为在职人员、年龄不超过58周岁并具副高级及以上职称；其他单位须核对本单位推荐资格和节点。",
    direction: "通知重点支持代谢性疾病、肿瘤、心脑血管疾病、呼吸系统疾病等防治研究，以及适合县域和基层推广的医疗卫生技术。",
    collaboration: "仅作已完成前置审批团队的条件性窗口：该院伦理材料9月20日已截止，电子材料10月8日下班前、纸质材料10月12日17:00前。上述日期不是全区统一截止，其他医院须先向科研部门确认，不能据此判断仍可从零申报。",
    url: "https://hospital2.glmc.edu.cn/info/3551/38411.htm",
    sourceLabel: "查看医院公开通知及前置条件"
  },
  {
    province: "全国通用", scope: "national",
    name: "国家自然科学基金联合基金生命健康重大专项2026年度项目",
    department: "国家自然科学基金委员会",
    status: "watch", statusLabel: "10月7日开放", opensAt: "2026-10-07 00:00",
    deadline: "2026-10-10 16:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "呼吸系统疾病"], themeBasis: "部分指南涉及肿瘤及肺损伤，非慢病通用申报",
    applicant: "面向符合条件的国家自然科学基金依托单位，不限于浙江省；申请人资格和具体任务须进入科学基金系统核对。",
    direction: "创新药物、高端医疗器械、生物技术和精准医学等方向；公开解读涉及肿瘤相关机制、放射性肺损伤等医学问题。",
    collaboration: "系统受理为10月7日至10日16:00。医院应先核对完整方向及研究基础，并关注联合基金成果转化与知识产权约定。不能把所有慢病选题都视为符合指南。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/141470.html",
    extraSources: [
      {label: "申报时间：天津工业大学通知", url: "https://www.tiangong.edu.cn/2026/0908/c8679a117214/pagem.htm"},
      {label: "公开方向：瑞金医院通知", url: "https://rjvpn2.rjh.com.cn/2018RJPortal/doc/2026/09/03/74424.shtml"}
    ]
  },
  {
    province: "全国通用", scope: "national",
    name: "2026年度国家自然科学基金专项项目：炎症性疾病中细胞焦亡的机制解码与转化医学研究",
    department: "国家自然科学基金委员会",
    status: "open", statusLabel: "近期截止",
    deadline: "2026-10-10 16:00", verifiedAt: "2026-10-03",
    themes: ["心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "交叉研究参考，不代表指南定向支持三类慢病",
    applicant: "通过国家自然科学基金依托单位申报，申请条件、限项和指南任务以科学基金系统为准。",
    direction: "围绕炎症性疾病中的细胞焦亡机制与转化研究。慢病团队可评估自身炎症机制研究基础，但须与完整指南任务逐项匹配。",
    collaboration: "国家提交截止为10月10日16:00，海南大学通知中的10月8日为该校内部节点。其他医院应以本单位内部安排预留审核时间。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/141370.html",
    extraSources: [{label: "截止时间依据：海南大学通知", url: "https://scitech.hainanu.edu.cn/info/1069/11933.htm"}]
  },
  {
    province: "全国通用", scope: "national",
    name: "冠状病毒-宿主免疫互作的全景动态机制与干预策略重大研究计划2026年度项目",
    department: "国家自然科学基金委员会",
    status: "open", statusLabel: "近期截止",
    deadline: "2026-10-08 16:00", verifiedAt: "2026-10-03",
    themes: ["呼吸系统疾病"], themeBasis: "感染免疫及长新冠交叉方向，非慢性呼吸病专设",
    applicant: "具有基础研究经历和高级职称的依托单位科研人员；在站博士后、在读研究生及非依托单位人员不得作为申请人。",
    direction: "冠状病毒与宿主免疫互作、组织损伤、长新冠及相关免疫机制研究。医院可结合规范队列和免疫表型等研究基础核对指南。",
    collaboration: "申报系统9月30日至10月8日16:00受理。项目重点是冠状病毒免疫机制，不能仅以慢阻肺、哮喘等疾病名称申报。涉及感染样本须满足伦理和生物安全要求。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/141410.html"
  },
  {
    province: "全国通用", scope: "national",
    name: "组织器官再生修复的信息解码及有序调控重大研究计划2026年度集成项目",
    department: "国家自然科学基金委员会",
    status: "open", statusLabel: "近期截止",
    deadline: "2026-10-08 16:00", verifiedAt: "2026-10-03",
    themes: ["心脑血管疾病", "呼吸系统疾病"], themeBasis: "器官损伤与修复交叉方向，非慢病专设",
    applicant: "申请人须有基础研究经历和高级职称；集成项目至少由2个独立实验室或课题组组成，并符合依托单位、限项等要求。",
    direction: "心、肺、神经、血管等组织器官损伤后的再生、纤维化和病理转归；可结合单细胞、多组学、类器官与人工智能开展集成研究。",
    collaboration: "10月8日16:00前由依托单位确认提交。2026年本指南支持集成项目，约300万元/项、2年，适合已有多团队协作与成熟研究基础的单位。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/141461.html"
  },
  {
    province: "全国通用", scope: "national",
    name: "国家自然科学基金医学科学部2026年度专项项目（第一批）",
    department: "国家自然科学基金委员会医学科学部",
    status: "watch", statusLabel: "10月9日开放", opensAt: "2026-10-09 00:00",
    deadline: "2026-10-13 16:00", verifiedAt: "2026-10-03",
    themes: [], themeBasis: "其他医学方向，不作为四大慢病直接专项",
    applicant: "通过符合条件的国家自然科学基金依托单位申报，负责人资格及申请类别以系统完整指南为准。",
    direction: "基于免疫力解码的自身免疫性疾病预警与精准分型；口腔微生态AI解析及其失衡致病机制研究。",
    collaboration: "系统受理为10月9日至13日16:00。适合有免疫学、临床分型、微生态与人工智能交叉研究基础的医院团队，须先核对具体任务。",
    url: "https://www.nsfc.gov.cn/p1/3381/2824/141904.html",
    extraSources: [{label: "申报时间：桂林医科大学通知", url: "https://www.glmu.edu.cn/kjc/info/1080/3682.htm"}]
  },
  {
    province: "上海", scope: "province",
    name: "2026年度上海市科技产业高质量发展计划：创新药械产品应用示范",
    department: "上海市科学技术委员会",
    status: "open", statusLabel: "申报中",
    deadline: "2026-10-23 16:30", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "按产品适应证匹配，不是四类疾病定向指南",
    applicant: "上海市符合指南要求的单位；医疗机构牵头方向通常要求负责人高级职称，企业须符合药品上市许可持有人或医疗器械注册人等相应条件。",
    direction: "创新药品与医疗器械应用示范，适合具有符合条件产品和临床应用基础的医院、企业联合团队。",
    collaboration: "申报窗口9月29日至10月23日16:30。注意产品在沪生产、注册证或批准文件、收费编码及采购承诺等分方向要求；不能把尚未获批的研发产品直接当作应用示范项目申报。",
    url: "https://kjgl.stcsm.sh.gov.cn/wdcms/xmsb/2024.jhtml"
  },
  {
    province: "江苏", scope: "province",
    name: "2026年度江苏省中医药科技发展计划项目",
    department: "江苏省卫生健康委员会 / 江苏省中医药管理局",
    status: "open", statusLabel: "申报中",
    deadline: "2026-10-23 17:30", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "中医药选题参考，须符合具体指南",
    applicant: "江苏省具备中医药科研条件、独立法人资格和独立核算条件的医疗、教学、科研等单位；负责人须在职并符合所选类别条件。",
    direction: "中医药临床研究、应用基础研究及相关技术创新。慢病团队可结合诊疗优势、客观疗效指标和多中心研究基础核对指南。",
    collaboration: "网上申报9月28日至10月23日17:30；纸质材料另有10月26日节点，不能代替网上截止。重点项目可关注医工交叉、多学科协作及双负责人等组织要求。",
    url: "https://wjw.jiangsu.gov.cn/art/2026/9/24/art_49511_11834923.html"
  },
  {
    province: "黑龙江", scope: "province",
    name: "2026年度黑龙江省医药卫生科技项目（重点、青年及面上类别）",
    department: "黑龙江省卫生健康委员会",
    status: "open", statusLabel: "10月5日截止",
    deadline: "2026-10-05 24:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "医学选题参考，非四类疾病专设",
    applicant: "黑龙江省符合申报范围的单位及在职科研人员；重点、青年、面上类别分别有职称、学历、年龄等条件，并受单位推荐名额限制。",
    direction: "医学基础与临床应用研究；可结合慢病诊断、机制、临床评价等方向选题，但须符合具体类别要求与医院研究基础。",
    collaboration: "公开通知载明系统10月5日24:00关闭，时间紧，仅建议材料成熟且已确认单位审核安排的团队跟进。通知对经费落实有要求，无经费支持的课题不予申报立项，须先确认资助或配套来源。",
    url: "https://www.qmu.edu.cn/2026/0923/c6215a210685/page.htm",
    sourceLabel: "查看齐齐哈尔医学院公开通知"
  },
  {
    province: "江西", scope: "province",
    name: "2027年度江西省自然科学基金项目",
    department: "江西省科学技术厅",
    status: "open", statusLabel: "申报中",
    deadline: "2026-10-29 17:00", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "基础研究选题参考，非慢病定向专项",
    applicant: "注册满1年、具有独立法人资格和基础研究条件的企事业单位；申请人须为实际工作单位在职在岗人员，通常需高级职称、博士学位或2名同行高级职称专家推荐，青年C类另有规定。",
    direction: "自然科学基础研究及相关创新选题；医院可围绕疾病机制、标志物和方法学等基础科学问题核对基金类别及指南。",
    collaboration: "9月29日起填报，申请人截止10月29日17:00。限额推荐及单位内审须提前安排；九江学院10月23日的材料节点仅适用该校，不是全省统一截止。合作研究单位不超过2家。",
    url: "https://m.jju.edu.cn/info/1044/93258.htm",
    sourceLabel: "查看九江学院转载通知",
    extraSources: [{label: "江西省科技管理信息系统", url: "https://kjgl.kjt.jiangxi.gov.cn/#/index"}]
  },
  {
    province: "宁夏", scope: "province",
    name: "2027年度宁夏回族自治区自然科学基金项目",
    department: "宁夏回族自治区科学技术厅",
    status: "open", statusLabel: "申报中",
    deadline: "2026-10-28（集中受理）", verifiedAt: "2026-10-03",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"], themeBasis: "基础研究选题参考，非慢病定向专项",
    applicant: "通过宁夏符合条件的单位申报；分创新群体、重点、青年A类、青年B类、一般项目。各类别有项目经历、年龄及学历职称要求，不能统一套用。",
    direction: "自然科学领域基础研究与应用基础研究；医院可围绕慢病机制和诊断相关基础科学问题选题，具体支持范围须核对类别指南。",
    collaboration: "自治区集中受理截止10月28日，通知未明确具体时刻，应提前提交。宁夏医科大学内部材料截止10月21日，其他医院另行确认内审安排；同年度限报1项，未验收基金项目等限项须核对。",
    url: "https://www.nxmu.edu.cn/kxjsc/info/1063/3808.htm",
    sourceLabel: "查看宁夏医科大学公开通知"
  }
];

const NATIONAL_SEPTEMBER_PROJECTS = [
  {
    province: "全国通用",
    scope: "national",
    name: "国家重点研发计划“高端科研仪器研制”重点专项2026年度（第一批）项目",
    department: "工业和信息化部 / 国家科技管理信息系统",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-09-18 16:00",
    verifiedAt: "2026-09-01",
    applicant: "中国大陆境内注册的科研院所、高等学校和企业等，须具有独立法人资格；医院参与方式需结合具体指南方向和单位属性核对。",
    direction: "适合高端科研仪器、关键部件、检测技术、样机研制和典型应用示范等方向。",
    collaboration: "医院可重点评估临床需求、样本资源、方法学评价和应用示范任务；申报团队须覆盖指南方向全部研究内容和考核指标。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260731/5852.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "癌症、心脑血管、呼吸和代谢性疾病防治研究国家科技重大专项2027年度项目",
    department: "国家卫生健康委科教司 / 国家科技管理信息系统",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-09-20 16:00",
    verifiedAt: "2026-09-01",
    applicant: "医疗机构、科研院所、高等学校和企业等可申报或参与；临床研究类项目由医疗机构牵头。",
    direction: "围绕癌症、心脑血管、呼吸和代谢性疾病的机制、早筛早诊、风险评估、临床研究和示范推广。",
    collaboration: "适合医院围绕真实临床问题组织多中心研究，并结合标志物、检测方法、队列建设和临床评价明确各参与单位任务。",
    themes: ["癌症", "心脑血管疾病", "呼吸系统疾病", "代谢性疾病"],
    themeBasis: "四大慢病国家重大专项（本轮已截止）",
    sourceLabel: "查看首都医科大学转载通知",
    url: "https://www.ccmu.edu.cn/old/ky_12910/a835d194f04340a1bb9f46b9d492c8eb.htm"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "新发突发与重大传染病防控国家科技重大专项2027年度项目",
    department: "国家卫生健康委科教司 / 国家科技管理信息系统",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-09-20 16:00",
    verifiedAt: "2026-09-01",
    applicant: "医疗机构、科研院所、高等学校和企业等可按指南申报或参与，须通过规定推荐单位组织推荐。",
    direction: "适合病原检测、传染病监测预警、临床诊断、免疫应答、公共卫生防控和应急技术储备等方向。",
    collaboration: "医院可结合感染性疾病临床资源、样本队列、检测流程和多中心评价基础，逐项核对指南任务与伦理、生物安全要求。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260731/5857.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "创新药物研发国家科技重大专项2027年度项目（常规项目）",
    department: "国家卫生健康委科教司 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需核对指南",
    deadline: "2026-09-20 16:00",
    verifiedAt: "2026-09-01",
    applicant: "医疗机构、科研院所、高等学校和企业等可按指南申报或参与；本页仅列仍在窗口期的常规项目。",
    direction: "主要面向创新药物研发，也可关注与临床试验、患者分层、疗效监测和伴随研究相关的指南方向。",
    collaboration: "与医院检验科研的关联取决于具体指南任务，不宜仅凭项目名称申报；已于8月截止的应急项目不在本页展示。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260731/5853.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "新一代人工智能国家科技重大专项2026年度“以赛代评”公开项目",
    department: "新一代人工智能国家科技重大专项办公室 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "近期截止",
    deadline: "2026-09-04 16:00",
    verifiedAt: "2026-09-01",
    applicant: "科研院所、高等学校和企业等可按指南申报；医院通常需结合牵头单位资格和具体赛题判断参与方式。",
    direction: "适合已有医学人工智能、临床数据、多模态分析或算法验证基础，且与指南赛题直接匹配的团队。",
    collaboration: "时间较紧，仅建议已有成熟团队和材料的单位立即核对赛题、推荐渠道及联合申报协议。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260731/5858.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "移动信息网络国家科技重大专项2026年度第二批项目（公开竞争）",
    department: "工业和信息化部 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "即将开放",
    deadline: "2026-10-08 16:00",
    verifiedAt: "2026-09-01",
    applicant: "企业、科研院所、高校和新型研发机构等可按指南申报；国科管系统填报自2026年9月9日8:00开始。",
    direction: "主要面向移动信息网络技术，医院可关注与医疗物联网、院外监测、数据传输和应用验证直接相关的指南任务。",
    collaboration: "该专项并非通用医疗科研项目，建议先核对指南是否存在医疗应用场景，再确定医院作为参与单位的任务边界。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260819/5862.html"
  }
];

const PROVINCE_SEPTEMBER_PROJECTS = [
  {
    province: "上海",
    scope: "province",
    name: "2026年度“上海伙伴科研计划”（第三批）",
    department: "上海市科学技术委员会",
    status: "watch",
    statusLabel: "需核对指南",
    deadline: "2026-10-31 16:30",
    verifiedAt: "2026-09-01",
    applicant: "申报单位、合作对象和项目方向以上海市科技管理信息系统内的具体指南为准。",
    direction: "适合具有明确国际科研合作基础的团队，医学健康方向需进一步核对指南支持范围。",
    collaboration: "建议由医院科研管理部门先进入官方系统查看指南及附件，再确认单位资格、合作方条件和推荐流程。",
    url: "https://svc20.stcsm.sh.gov.cn/project"
  },
  {
    province: "江苏",
    scope: "province",
    name: "2026年度南京市国际/港澳台科技合作项目",
    department: "南京市科学技术局",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-09-24 17:00",
    verifiedAt: "2026-09-01",
    applicant: "南京市具有独立法人资格的企业、新型研发机构和医疗机构等；联合研发项目需已有境外合作基础并签署合作协议。",
    direction: "重点支持软件信息、生物医药、装备智造和新材料，可结合医学检测、临床研究或医工交叉开展国际联合研发。",
    collaboration: "市属公立医疗机构由市卫健委推荐，省属公立医疗机构由本单位科研管理部门审核；网上提交后还需关注推荐和纸质材料节点。",
    url: "https://kjj.nanjing.gov.cn/njskxjswyh/202608/t20260819_5896194.html"
  },
  {
    province: "广东",
    scope: "province",
    name: "广州市2026年企业创新计划生物医药产业创新补助",
    department: "广州市科学技术局",
    status: "open",
    statusLabel: "9月8日开放",
    deadline: "2026-09-29 18:00",
    verifiedAt: "2026-09-01",
    applicant: "广州地区从事生物医药研发、临床试验、成果转化等活动的企业、医疗机构及其他符合条件的产学研用单位。",
    direction: "包含新药临床研究、医疗器械产品研发转化、机构认证、研发服务和临床试验服务等5个补助方向。",
    collaboration: "网上填报自9月8日9:00开始；该项目为政策性后补助，应重点核对支持年度、既往投入凭证、伦理材料和各方向附件要求。",
    url: "https://kjj.gz.gov.cn/xxgk/zwdt/tztg/wjgg/content/post_10976909.html"
  }
];

function septemberProjects() {
  return [...NATIONAL_SEPTEMBER_PROJECTS, ...PROVINCE_SEPTEMBER_PROJECTS];
}

const NATIONAL_AUGUST_PROJECTS = [
  {
    province: "全国通用",
    scope: "national",
    name: "国家高性能医疗器械创新中心2026年开放基金暨智影联创平台（第二批）项目",
    department: "国家高性能医疗器械创新中心",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-14 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重点面向各省市县级医院及相关单位；需按指南提交纸质材料和电子文档。",
    direction: "智慧影像、人工智能和深度学习相关临床研究；更适合影像医学、医工交叉和医院科研平台。",
    collaboration: "本项目主要面向智慧影像和医学人工智能方向，适合已有医学影像、多模态诊疗或医工交叉研究基础的团队结合指南进一步研判。",
    url: "https://www.nmed.org.cn/Content/kjgg/kfjj/2026-07/147362.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "重点新材料研发及应用国家科技重大专项2026年度第二批项目",
    department: "科学技术部 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需核对指南",
    deadline: "2026-08-16 16:00",
    verifiedAt: "2026-08-09",
    applicant: "企业、科研院所、高校、新型研发机构等；由相应推荐单位推荐。",
    direction: "适合关键材料、传感器件、芯片、耗材材料或仪器关键部件等方向。",
    collaboration: "医院可结合指南要求参与应用验证或临床场景研究；申报内容需突出新材料相关科学问题和技术指标。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260703/5841.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "国家重点研发计划“发育编程及其代谢调节”“合成生物学”重点专项2026年度项目",
    department: "国家自然科学基金委员会 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需核对指南",
    deadline: "2026-09-01 16:00",
    verifiedAt: "2026-08-09",
    applicant: "科研院所、高校、企业等可作为牵头或参与单位；医院可参与机制研究、样本队列和临床问题凝练。",
    direction: "适合合成生物学、疾病机制、关键试剂材料、生物制造或诊断底层技术。",
    collaboration: "申报前建议逐项核对指南方向、科学问题、任务指标及联合体分工。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260720/5842.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "国家网络空间安全国家科技重大专项第三批项目（公开类）",
    department: "国家网络空间安全重大专项管理办公室 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需核对指南",
    deadline: "2026-09-01 16:00",
    verifiedAt: "2026-08-09",
    applicant: "符合指南的科研机构、高校、企业等；需通过推荐单位组织推荐。",
    direction: "适合医院数据安全、医学数据流通以及检验、病理和科研数据治理等信息安全方向。",
    collaboration: "适合已有医院信息中心、科研数据平台或医学人工智能数据安全研究基础的团队结合指南研判。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260713/5843.html"
  }
];

const PROVINCE_AUGUST_PROJECTS = [
  {
    province: "北京",
    scope: "province",
    name: "2027年北京市中医药科技发展资金项目",
    department: "北京市中医药管理局",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-17 17:00",
    verifiedAt: "2026-08-10",
    applicant: "北京地区医疗、教学、科研机构及中医药企业；天津、河北相关单位可按指南作为一般项目依托单位申报不资助项目。",
    direction: "重点项目、区域项目、一般项目、青年项目、延续项目；研究方向覆盖中医药循证研究、中西医协同、中医药交叉创新、中药和器械装备、康复、护理等。",
    collaboration: "中医医院、综合医院中医科及医工交叉团队可关注检测评价、智能辅助诊疗、器械装备和临床转化方向；具体选题需符合中医药项目体系要求。",
    url: "https://zyj.beijing.gov.cn/zwgk/2024zcwj/202607/t20260722_4778607.html"
  },
  {
    province: "上海",
    scope: "province",
    name: "上海市科技管理信息系统在申报项目",
    department: "上海市科学技术委员会",
    status: "watch",
    statusLabel: "平台信息",
    deadline: "2026-10-31 16:30",
    verifiedAt: "2026-08-10",
    applicant: "以上海市科技管理信息系统具体指南为准；医院、高校、科研机构、企业需按项目类型确认申报资格。",
    direction: "截至核验时，系统显示“上海伙伴科研计划”等项目仍在申报中；生物医药、科学仪器等前期指南已过期，不作为当前新申报机会。",
    collaboration: "建议先按国际合作、科研合作和成果转化等方向进行筛选，再进入申报系统核对具体指南、单位资格和时间节点。",
    url: "https://svc20.stcsm.sh.gov.cn/project"
  },
  {
    province: "广东",
    scope: "province",
    name: "深圳市2026年度基础研究专项自然科学基金计划青年项目",
    department: "深圳市科技创新局",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-31 16:00",
    verifiedAt: "2026-08-10",
    applicant: "深圳市相关单位自主申报，原则上使用项目负责人账号登录深圳市科技业务管理系统在线填报。",
    direction: "基础研究青年项目，适合深圳医院青年科研人员围绕临床问题、标志物、检测方法、医学数据和转化前研究开展选题准备。",
    collaboration: "申报前可结合前期研究基础，进一步完善研究设计、样本方案、检测方法和统计分析计划。",
    url: "https://stic.sz.gov.cn/gkmlpt/content/12/12871/post_12871215.html"
  },
  {
    province: "浙江",
    scope: "province",
    name: "2027年度浙江省自然科学基金项目",
    department: "浙江省科学技术厅 / 浙江省自然科学基金委员会",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-24 17:30",
    verifiedAt: "2026-08-09",
    applicant: "医院、高校、科研院所PI牵头；企业可作为合作单位或技术支持方。",
    direction: "适合围绕临床问题开展标志物、检测方法、仪器算法、样本队列和机制研究。",
    collaboration: "可围绕临床科学问题、标志物、检测方法、仪器算法和样本队列完善研究方案；合作单位职责以指南要求为准。",
    url: "https://zjnsf.kjt.zj.gov.cn/insiis7/api/site/v1/post/detail?categoryId=2018515&postId=1529810612492697600"
  },
  {
    province: "重庆",
    scope: "province",
    name: "2026年度技术创新与应用发展重大专项项目",
    department: "重庆市科学技术局",
    status: "open",
    statusLabel: "截止节点",
    deadline: "2026-08-10 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重庆市内符合条件的项目承担单位；具体指南和流程需登录“渝快办”科创服务查看。",
    direction: "支持人工智能、高端器件与芯片、核心软件、先进制造、生物医药专项。",
    collaboration: "可关注生物医药、医学人工智能、检测装备和临床应用方向；申报前需核对当前节点，仅适合已有前期基础和申报材料的团队参考。",
    url: "https://kjj.cq.gov.cn/zwxx_176/tzgg/202607/t20260710_15812932.html"
  },
  {
    province: "河南",
    scope: "province",
    name: "2026年度省级科技研发计划联合基金（学科类）项目",
    department: "河南省科学技术厅 / 河南省财政厅",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-25 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重点面向高等院校、科研院所等基础研究、应用研究和交叉学科协同攻关主体。",
    direction: "适合医院与高校/科研院所围绕临床问题、应用基础研究、交叉学科方向开展合作。",
    collaboration: "医院与高校、科研院所可围绕检测方法、临床样本、诊断指标及转化应用场景凝练科学问题；申报前需核对指南资助领域。",
    url: "https://kjt.henan.gov.cn/2026/07-08/3373667.html"
  },
  {
    province: "广西",
    scope: "province",
    name: "2027年广西科技计划项目申报指南（第一版）",
    department: "广西壮族自治区科学技术厅",
    status: "open",
    statusLabel: "申报信息",
    deadline: "2026-08-21 18:00",
    verifiedAt: "2026-08-10",
    applicant: "广西区内医院、高校、科研院所、企业等按指南组织申报；推荐单位须按系统节点完成推荐。",
    direction: "本批为“赋能”行动计划（广西重点研发计划），涵盖社会发展、前沿技术、科技人才、对外合作等方向；医疗健康相关方向需登录桂科管系统核对指南。",
    collaboration: "医院可围绕临床需求、检测技术、医学人工智能、诊疗场景和成果转化方向开展联合研究；建议先由科研管理部门核对系统指南和推荐权限。",
    url: "https://www.gxnu.edu.cn/2026/0721/c1441a347421/page.htm"
  },
  {
    province: "广西",
    scope: "province",
    name: "广西科技“夯基”行动计划（基金类项目/广西自然科学基金青年科学基金）",
    department: "广西壮族自治区科学技术厅",
    status: "watch",
    statusLabel: "前期信息",
    deadline: "待自治区科技厅正式发布",
    verifiedAt: "2026-08-10",
    applicant: "预计面向符合条件的广西依托单位科研人员；青年科学基金具体年龄、类别和限项以正式指南为准。",
    direction: "高校通知提示“夯基”行动计划（基金类项目）将后续发布；青年科学基金属于广西自然科学基金体系，可作为前期信息持续关注。",
    collaboration: "该项目尚未正式开放申报，可提前开展基础研究选题准备；申报资格、截止时间和官方入口以自治区科技厅正式指南为准。",
    url: "https://nnfx.glut.edu.cn/kjglb/info/1009/1572.htm"
  },
  {
    province: "福建",
    scope: "province",
    name: "2026年福建省卫生健康重大科研专项",
    department: "福建省卫生健康委员会",
    status: "watch",
    statusLabel: "申报流程跟进",
    deadline: "2026-08-14 17:00",
    verifiedAt: "2026-08-09",
    applicant: "申报单位提交节点已在7月31日结束；8月14日为推荐单位推荐截止，8月20日为纸质材料受理截止。",
    direction: "围绕疾病防治重大需求和临床研究关键技术，鼓励医疗卫生机构、高校、科研院所及企业协同攻关。",
    collaboration: "本项目不作为新的申报入口；已完成系统提交的单位可按通知继续核对推荐、纸质材料和合作协议等后续节点。",
    url: "https://wjw.fujian.gov.cn/jggk/csxx/kjjyc/yxyj/202607/t20260707_7174968.htm"
  }
];

function augustProjects() {
  return [...NATIONAL_AUGUST_PROJECTS, ...PROVINCE_AUGUST_PROJECTS];
}

function augustArchiveProjects() {
  return augustProjects().map((project) => ({
    ...project,
    status: "archive",
    statusLabel: "历史归档"
  }));
}

const JULY_ARCHIVE_PROJECTS = [
  {
    province: "全国通用",
    scope: "national",
    name: "新一代人工智能国家科技重大专项2026年度第一批公开项目",
    department: "科学技术部 / 国家科技管理信息系统",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-07-17 16:00",
    verifiedAt: "2026-08-10",
    applicant: "符合指南的高校、科研院所、企业等；申报需通过推荐单位组织推荐。",
    direction: "检验数据融合、多模态辅助诊断、病理AI、急危重症风险预测和临床数据应用。",
    collaboration: "本条为7月历史归档，不作为当前申报入口；原项目更适合已有临床数据、医学人工智能和联合研究基础的团队。",
    sourceLabel: "进入官方平台",
    url: "https://service.most.gov.cn/index/"
  },
  {
    province: "北京",
    scope: "province",
    name: "2026年中关村科技型小微企业关键技术创新支持项目",
    department: "北京市科学技术委员会 / 中关村科学城管理委员会",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-07-22 17:00",
    verifiedAt: "2026-08-10",
    applicant: "符合条件的科技型小微企业；以企业独立申报资格、研发投入和知识产权要求为准。",
    direction: "仪器、试剂、算法、关键部件和产品性能升级等企业技术创新方向。",
    collaboration: "本条为企业主体项目历史归档；原申报需先核对企业资格，再结合指南判断医院临床场景验证的参与方式。",
    url: "https://kw.beijing.gov.cn/zwgk/zwgksbrl/202606/t20260622_4710524.html"
  },
  {
    province: "上海",
    scope: "province",
    name: "上海市2026年度科技创新行动计划科学仪器领域项目",
    department: "上海市科学技术委员会",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-07-23 16:30",
    verifiedAt: "2026-08-10",
    applicant: "企业、科研单位等按项目指南申报；具体资格以原通知为准。",
    direction: "科学仪器、软件、关键部件、试剂耗材和性能验证平台；涉及临床检验、病理、现场快速检测等设备与软件方向。",
    collaboration: "本条为科学仪器方向历史归档；相关研究可围绕检测平台、关键部件和方法学验证开展院所协作。",
    url: "https://stcsm.sh.gov.cn/zwgk/kyjhxm/xmsb/20260625/a76a6c5a5857460bbea4d736707c9fcb.html"
  },
  {
    province: "上海",
    scope: "province",
    name: "上海市科技攻关“揭榜挂帅”（第一批）项目指南",
    department: "上海市科学技术委员会",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-07-29 16:30",
    verifiedAt: "2026-08-10",
    applicant: "企业、高校、科研院所等按榜单方向揭榜；需先核对具体榜单和技术要求。",
    direction: "主要面向仪器核心部件、光学器件、人工智能开发平台等关键技术，普通临床验证与该类任务定位存在差异。",
    collaboration: "本条为7月历史归档，原项目适合已有技术平台、研发积累和联合攻关基础的团队。",
    url: "https://stcsm.sh.gov.cn/zwgk/kyjhxm/xmsb/20260625/bb63276d513843898cd60ac6f6160175.html"
  },
  {
    province: "广东",
    scope: "province",
    name: "广东省公共卫生与医药健康领域省企联合基金（第二批次）项目指南建议征集",
    department: "广东省科学技术厅",
    status: "archive",
    statusLabel: "指南征集归档",
    deadline: "2026-07-20 17:00",
    verifiedAt: "2026-08-10",
    applicant: "医院、科研单位等提交指南建议；企业可联合已注册省基金依托单位共同布局。",
    direction: "公共卫生、医药健康、检验数据融合、病理/检验AI和急危重症预测等临床问题。",
    collaboration: "该事项属于项目指南建议征集，不是正式项目申报；本页作为后续选题和指南形成过程的历史参考。",
    url: "https://gdstc.gd.gov.cn/zwgk_n/tzgg/content/post_4924372.html"
  },
  {
    province: "江苏",
    scope: "province",
    name: "江苏省高能级新型研发机构项目",
    department: "江苏省科学技术厅",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-07-12 18:00",
    verifiedAt: "2026-08-10",
    applicant: "具备联合实验室、研发中心等平台基础的企业和医院/科研机构联合体。",
    direction: "检验AI、病理图像、POCT急诊数据和医工交叉平台建设。",
    collaboration: "本条为平台建设类项目历史归档，原项目更适合已有联合实验室、研发中心或稳定合作基础的申报团队。",
    url: "https://kxjst.jiangsu.gov.cn/art/2026/6/29/art_82540_11796020.html"
  },
  {
    province: "辽宁",
    scope: "province",
    name: "辽宁省医疗器械临床创新成果转化项目第一轮集中征集",
    department: "辽宁省药品监督管理局",
    status: "archive",
    statusLabel: "成果转化归档",
    deadline: "2026-07-31 18:00",
    verifiedAt: "2026-08-10",
    applicant: "二级以上医疗机构填报；企业可作为转化协作方参与。",
    direction: "流式、POCT、病理、尿液等临床需求明确的医疗器械创意和成果转化。",
    collaboration: "该事项属于医疗器械临床创新成果转化征集，并非普通财政纵向课题；医院可提出临床需求，由相关单位共同完善技术和成果转化路径。",
    url: "https://ypjg.ln.gov.cn/ypjg/zwgk/gztz/ylqx/2026060209055527188/index.shtml"
  },
  {
    province: "黑龙江",
    scope: "province",
    name: "黑龙江省2026年省重点研发计划食品加工等4个专项项目",
    department: "黑龙江省工业和信息化厅",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-08-03 10:00",
    verifiedAt: "2026-08-10",
    applicant: "企业牵头创新联合体；需按专项方向和推荐单位要求申报。",
    direction: "医药轻工、信息电子、高端装备、仪器试剂耗材、检测平台和AI质控等产业化课题。",
    collaboration: "本条为7月历史归档；申报内容需按专项指南核对医疗健康和检测技术方向，普通临床验证与重点研发项目的任务要求存在差异。",
    url: "https://gxt.hlj.gov.cn/gxt/c106958/202607/c00_31957841.shtml"
  },
  {
    province: "湖北",
    scope: "province",
    name: "湖北省“楚天英才计划·双创团队”项目",
    department: "湖北省科学技术厅",
    status: "archive",
    statusLabel: "人才项目归档",
    deadline: "2026-07-31 24:00",
    verifiedAt: "2026-08-10",
    applicant: "有湖北落地团队、核心知识产权和产业化基础的科技型企业或创新平台。",
    direction: "医工交叉、检验/病理AI、急诊ICU风险预测和医疗器械产业化。",
    collaboration: "该项目侧重人才团队和产业化基础，并非普通临床验证项目；原申报更适合已有湖北主体、核心团队和知识产权基础的单位。",
    url: "https://kjt.hubei.gov.cn/kjdt/tzgg/202607/t20260701_5967838.shtml"
  },
  {
    province: "福建",
    scope: "province",
    name: "福建省平潭综合实验区重点产业科技创新项目",
    department: "福建省科学技术厅 / 平潭综合实验区",
    status: "archive",
    statusLabel: "历史归档",
    deadline: "2026-08-05 18:00",
    verifiedAt: "2026-08-10",
    applicant: "平潭有注册主体的企业牵头；具体产业方向和推荐流程以通知为准。",
    direction: "人工智能、电子信息、AI检测平台和数据应用等重点产业方向。",
    collaboration: "本条为企业主体项目历史归档；相关单位需结合人工智能检测平台或数据应用等产业方向核对指南，普通试剂研究与项目定位存在差异。",
    url: "https://kjt.fujian.gov.cn/xxgk/tzgg/202607/t20260714_7177878.htm"
  },
  {
    province: "福建",
    scope: "province",
    name: "福建省医疗卫生领域科技创新联合资金项目",
    department: "福建省科学技术厅 / 福建省卫生健康委员会",
    status: "archive",
    statusLabel: "申报流程归档",
    deadline: "2026-07-24 18:00",
    verifiedAt: "2026-08-10",
    applicant: "申报节点已结束；仅适用于合作医院已经完成院内/系统提交的项目继续跟推荐流程。",
    direction: "医疗卫生临床研究、检验AI、病理AI、慢病和基层POCT等临床问题。",
    collaboration: "本条不作为新的申报入口；归档信息仅用于查阅原推荐节点和后续材料要求。",
    url: "https://kjt.fujian.gov.cn/xxgk/ghjhlm/ndjh/202606/t20260603_7156185.htm"
  },
  {
    province: "西藏",
    scope: "province",
    name: "西藏自治区2026年科技计划项目指南建议征集",
    department: "西藏自治区科学技术厅",
    status: "archive",
    statusLabel: "指南征集归档",
    deadline: "2026-07-20 18:00",
    verifiedAt: "2026-08-10",
    applicant: "区内单位牵头提出指南建议；医院可联合企业围绕本地临床需求布局。",
    direction: "高原医学、人群健康、基层检测、POCT和藏区医疗能力提升。",
    collaboration: "该事项属于指南建议征集，不是直接立项申报；本页作为高原医学、基层检测和本地临床需求选题的历史参考。",
    url: "https://sti.xizang.gov.cn/xxgk/fdzdgk/tzgg/202506/t20250628_486771.html"
  }
];

function julyProjects() {
  return JULY_ARCHIVE_PROJECTS;
}

const DEFAULT_PROVINCE_REVIEW_NOTE = "截至2026-08-10，暂未核到仍在申报窗口且与医院临床科研相关的省级公开项目；本页展示全国通用项目，并持续关注省科技厅、卫生健康委、药监局和科研管理平台公开信息。";

const DEFAULT_JULY_REVIEW_NOTE = "7月归档核对：未在本页单列省级项目的地区，当时未核到仍在窗口期且与医院临床科研相关的本地纵向申报项目；页面保留全国人工智能专项及后续关注方向作为历史参考。";

const JULY_PROVINCE_REVIEW_NOTES = {
  "天津": "7月核对未发现仍在窗口期的本地临床检验或医疗健康相关项目；主要保留国家人工智能专项和天津市科技局生物医药方向作为历史关注入口。",
  "河北": "7月未核到仍在窗口期的省级临床检验相关纵向项目；医疗器械临床创新成果转化和国家人工智能专项作为历史关注方向。",
  "山西": "7月先投后股和重大专项建议征集窗口已结束，未核到可新报的省级临床检验相关项目；成果转化方向可作为后续选题参考。",
  "内蒙古": "7月未核到仍在窗口期的临床检验相关项目；社会公益和重大疾病防治方向作为后续关注重点。",
  "吉林": "7月未核到仍在窗口期的省级临床检验相关项目；保留科技发展计划、医药健康和卫生健康科技能力提升方向作为历史参考。",
  "浙江": "7月未核到明确仍在窗口期的省级临床检验相关项目；以国家人工智能专项和后续省重点研发方向为主。",
  "安徽": "7月未核到明确仍在窗口期的省级临床检验相关项目；重点关注人工智能、生命健康和医工交叉方向。",
  "江西": "7月重点研发计划已过申报期；未核到仍可新报的省级临床检验相关窗口，后续可关注重点研发和社会发展方向。",
  "山东": "7月未核到明确仍在窗口期的省级临床检验相关项目；主要保留国家人工智能专项和山东省科技厅后续通知入口。",
  "河南": "7月未核到明确仍在窗口期的省级临床检验相关项目；可结合医院研究基础关注国家人工智能专项和后续省级项目。",
  "湖南": "7月未核到仍在窗口期的省级临床检验相关项目；以国家人工智能专项和省科技厅医药健康、人工智能方向为主。",
  "广西": "7月未核到仍在窗口期的省级临床检验相关财政项目；自筹经费项目和卫生健康自筹课题窗口已过，后续继续关注科技计划。",
  "海南": "7月未核到仍在窗口期的省级纵向课题；创新医疗器械注册生产政策属于转化支持，不列为科研项目。",
  "四川": "7月主要跟进国家AI专项；未单列本地项目，建议持续监测科技攻关、重点研发和医疗健康方向。",
  "贵州": "7月未核到仍在窗口期的省级临床检验相关项目；后续关注成果转化、基础研究和卫生健康科研项目。",
  "云南": "7月基础研究和生物医药重点领域窗口已在月中结束；未核到仍可新报的临床检验相关项目。",
  "陕西": "7月未核到仍在窗口期的省级临床检验相关项目；后续关注秦创原、人工智能和医疗健康方向。",
  "甘肃": "7月未核到仍在窗口期的省级临床检验相关项目；后续关注生物医药、医疗器械、人工智能和临床医学。",
  "青海": "7月科研纵向项目层面未核到仍可新报的强相关入口；体外诊断试剂挂网属于市场准入，不列入科研归档。",
  "宁夏": "7月未核到仍在窗口期的临床检验相关项目；后续关注自然科学基金、成果转化和医疗卫生方向。",
  "新疆": "7月科技计划新申报窗口有限；科学技术奖和采购/成果转化不列为纵向科研项目。"
};

const PROVINCE_REVIEW_NOTES = {
  "天津": "截至2026-08-10，暂未核到仍在窗口期的天津市级医院临床科研相关纵向项目；本月可先查阅全国通用项目，并继续关注市科技局、市卫生健康委及中医药相关通知。",
  "河北": "截至2026-08-10，暂未核到河北省级可新报项目；已过期项目不展示为当前机会，建议重点关注全国通用项目和京津冀协同类中医药/医疗健康项目。",
  "山西": "截至2026-08-10，公开检索到的山西卫生健康重大专项项目建议征集已过期，暂不作为当前可申报项目展示。",
  "内蒙古": "截至2026-08-10，暂未核到内蒙古本月仍可新报的省级医院临床科研相关项目；可继续关注自治区科技厅社会公益和卫生健康方向后续批次。",
  "辽宁": "截至2026-08-10，辽宁省科技重大专项公开申报窗口已过，暂不作为当前可新报项目展示。",
  "吉林": "截至2026-08-10，吉林卫生健康科技能力提升计划已进入拟立项/公示阶段，暂不作为当前可新报项目展示。",
  "黑龙江": "截至2026-08-10，黑龙江省重点研发计划医疗健康专项和中医药科研课题公开窗口均已过，暂不作为当前可新报项目展示。",
  "江苏": "截至2026-08-10，江苏省前沿技术研发计划（卫生健康）和省科技重大专项公开申报窗口已过，暂不作为当前可新报项目展示。",
  "安徽": "截至2026-08-10，暂未核到安徽省本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注省科技厅、省卫生健康委后续批次。",
  "江西": "截至2026-08-10，暂未核到江西省本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注省科技厅、省卫生健康委后续批次。",
  "山东": "截至2026-08-10，山东省重点研发计划（成果找市场）第一批已过申报/答辩节点，暂不作为当前可新报项目展示。",
  "湖北": "截至2026-08-10，湖北省级重点研发、重大科技项目和卫生健康科技项目公开申报窗口已过，暂不作为当前可新报项目展示。",
  "湖南": "截至2026-08-10，湖南省重点研发计划、生物医药及医疗器械相关窗口已过或已立项，暂不作为当前可新报项目展示。",
  "海南": "截至2026-08-10，暂未核到海南省本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注省科技厅、省卫生健康委后续批次。",
  "四川": "截至2026-08-10，暂未核到四川省本月仍在窗口期且与医院临床科研相关的省级公开项目；可继续关注科技厅重大专项、核医疗及医药健康方向。",
  "贵州": "截至2026-08-10，贵州基础研究和卫健委科技基金公开窗口已过或已立项，暂不作为当前可新报项目展示。",
  "云南": "截至2026-08-10，云南医疗卫生领域科技计划已进入拟立项公示阶段；动态申报类项目需进入省科技管理系统核对具体储备规则。",
  "西藏": "截至2026-08-10，暂未核到西藏本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注自治区科技厅、卫生健康委后续批次。",
  "陕西": "截至2026-08-10，药品监管科学研究项目公开窗口已过；科技副总横向科研项目认定更偏企业人才和横向项目认定，因此未纳入医院科研项目主要展示范围。",
  "甘肃": "截至2026-08-10，暂未核到甘肃本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注省科技厅重大专项和重点研发计划后续批次。",
  "青海": "截至2026-08-10，青海省级科技计划含卫生健康、医疗器械和高原医学方向，但当前公开信息未核到新的本月申报节点；列为后续关注方向。",
  "宁夏": "截至2026-08-10，暂未核到宁夏本月仍在窗口期且与医院临床科研相关的省级公开项目；自然科学基金等窗口需等待新年度通知。",
  "新疆": "截至2026-08-10，暂未核到新疆本月仍在窗口期且与医院临床科研相关的省级公开项目；继续关注自治区卫生健康委科技计划和科技厅后续批次。"
};

const DATA = {
  currentDate: "2026-11-22",
  editions: [
    {
      id: "2026-11", label: "2026年11月版",
      note: "11月22日更新，项目来源核验至11月21日。保留四大慢病重点，默认按北京时间隐藏已截止项目。申报资格、院内审核和项目级别以正式指南及本单位认定为准。",
      provinces: ALL_PROVINCES, projects: NOVEMBER_PROJECTS,
      defaultReviewNote: "本版尚未收录该地区已核实的地方申报项目，不代表当地没有项目。以下为符合筛选条件的全国项目；地方信息请同时向医院科研管理部门核对。"
    },
    {
      id: "2026-10",
      label: "2026年10月归档", archive: true,
      note: "历史归档：保留10月3日核验的项目及原申报节点，不作为当前申报依据。",
      provinces: ALL_PROVINCES,
      projects: OCTOBER_PROJECTS.map((project) => ({...project, status: "archive", statusLabel: "历史归档"})),
      defaultReviewNote: "本次检索尚未收录该地区已核实的地方申报项目，不代表当地没有项目。以下保留符合筛选条件的全国项目；地方申报请同时向本单位科研管理部门核对。"
    },
    {
      id: "2026-09",
      label: "2026年9月归档",
      archive: true,
      note: "历史归档：保留9月版收录内容，不能作为当前申报依据。四大慢病国家重大专项2027年度本轮网上申报已于9月20日16:00截止。",
      provinces: ALL_PROVINCES,
      projects: septemberProjects().map((project) => ({...project, status: "archive", statusLabel: "历史归档"})),
      defaultReviewNote: "截至2026年9月1日，暂未核到该地区仍在窗口期且与医院科研直接相关的省级公开项目；本页保留全国通用项目，并持续关注当地科技、卫生健康和科研管理部门的正式通知。"
    },
    {
      id: "2026-08",
      label: "2026年8月归档",
      note: "历史归档：收录8月公开项目及当时核验的申报节点，仅供查阅，不作为当前申报依据。",
      archive: true,
      provinces: ALL_PROVINCES,
      projects: augustArchiveProjects(),
      reviewNotes: PROVINCE_REVIEW_NOTES,
      defaultReviewNote: DEFAULT_PROVINCE_REVIEW_NOTE
    },
    {
      id: "2026-07",
      label: "2026年7月归档",
      note: "历史归档：收录7月公开项目、指南征集及申报节点，仅供查阅，不作为当前申报依据。",
      archive: true,
      provinces: ALL_PROVINCES,
      projects: julyProjects(),
      reviewNotes: JULY_PROVINCE_REVIEW_NOTES,
      defaultReviewNote: DEFAULT_JULY_REVIEW_NOTE
    }
  ],
  archiveDocuments: [
    "2026年7月北京地区项目归档",
    "2026年7月浙江地区项目归档",
    "2026年7月第一批省市项目归档",
    "2026年7月其他省区项目归档"
  ]
};

const state = {
  editionId: DATA.editions[0].id,
  province: "全部",
  theme: "全部",
  currentOnly: true,
  query: ""
};

const els = {
  editionSelect: document.querySelector("#editionSelect"),
  themeSelect: document.querySelector("#themeSelect"),
  focusNotice: document.querySelector("#focusNotice"),
  provinceList: document.querySelector("#provinceList"),
  searchInput: document.querySelector("#searchInput"),
  currentOnlyBtn: document.querySelector("#currentOnlyBtn"),
  pageTitle: document.querySelector("#pageTitle"),
  pageSubtitle: document.querySelector("#pageSubtitle"),
  provinceTitle: document.querySelector("#provinceTitle"),
  provinceHint: document.querySelector("#provinceHint"),
  metricProvince: document.querySelector("#metricProvince"),
  metricProvinceLabel: document.querySelector("#metricProvinceLabel"),
  metricOpen: document.querySelector("#metricOpen"),
  metricOpenLabel: document.querySelector("#metricOpenLabel"),
  metricDeadline: document.querySelector("#metricDeadline"),
  metricDeadlineLabel: document.querySelector("#metricDeadlineLabel"),
  metricVerified: document.querySelector("#metricVerified"),
  metricVerifiedLabel: document.querySelector("#metricVerifiedLabel"),
  deadlineTitle: document.querySelector("#deadlineTitle"),
  deadlineList: document.querySelector("#deadlineList"),
  projectList: document.querySelector("#projectList")
};

function getEdition() {
  return DATA.editions.find((edition) => edition.id === state.editionId) || DATA.editions[0];
}

function isArchiveEdition(edition = getEdition()) {
  return Boolean(edition.archive);
}

function statusClass(status) {
  if (status === "open") return "open";
  if (status === "watch") return "watch";
  if (status === "expired") return "expired";
  return "archive";
}

function parseDeadline(value) {
  const match = String(value).match(/(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}):(\d{2}))?/);
  if (!match) return null;
  const [, y, m, d, hh = "23", mm = "59"] = match;
  // All published deadlines use Beijing time, independent of the visitor's timezone.
  return new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), Number(hh) - 8, Number(mm), match[4] ? 0 : 59, match[4] ? 0 : 999));
}

function projectStatus(project) {
  if (isArchiveEdition()) return {status: "archive", label: "历史归档"};
  const now = Date.now();
  const deadline = parseDeadline(project.deadline);
  if (deadline && deadline.getTime() <= now) return {status: "expired", label: "已截止"};
  if (project.opensAt) {
    const opens = parseDeadline(project.opensAt);
    if (opens && opens.getTime() <= now) return {status: "open", label: "申报中"};
  }
  return {status: project.status, label: project.statusLabel};
}

function filteredProjects() {
  const edition = getEdition();
  const q = state.query.trim().toLowerCase();
  return edition.projects.filter((project) => {
    if (
      state.province !== "全部" &&
      project.province !== state.province &&
      project.scope !== "national"
    ) return false;
    if (!isArchiveEdition(edition) && state.currentOnly && projectStatus(project).status === "expired") return false;
    if (state.theme === "四大慢病" && !(project.themes || []).length) return false;
    if (!["全部", "四大慢病"].includes(state.theme) && !(project.themes || []).includes(state.theme)) return false;
    if (!q) return true;
    return [
      project.province,
      project.name,
      project.department,
      project.direction,
      project.applicant,
      project.collaboration,
      (project.themes || []).join(" "),
      project.themeBasis
    ].join(" ").toLowerCase().includes(q);
  });
}

function renderEditionSelect() {
  els.editionSelect.innerHTML = DATA.editions.map((edition) => {
    const selected = edition.id === state.editionId ? "selected" : "";
    return `<option value="${edition.id}" ${selected}>${edition.label}</option>`;
  }).join("");
}

function renderProvinceList() {
  const edition = getEdition();
  const provinces = ["全部", ...edition.provinces];
  els.provinceList.innerHTML = provinces.map((province) => {
    const active = province === state.province ? "active" : "";
    const hasProject = province === "全部" || edition.projects.some((item) => item.province === province || item.scope === "national");
    const dim = hasProject ? "" : "dim";
    return `<button class="province-btn ${active} ${dim}" type="button" data-province="${province}">${province}</button>`;
  }).join("");
}

function renderMetrics(projects) {
  const edition = getEdition();
  const archiveMode = isArchiveEdition(edition);
  const openProjects = archiveMode
    ? projects.filter((project) => project.status === "archive")
    : projects.filter((project) => ["open", "watch"].includes(projectStatus(project).status));
  const deadlines = openProjects
    .map((project) => ({date: parseDeadline(project.deadline), label: project.deadline.match(/\d{4}-\d{2}-\d{2}/)?.[0]}))
    .filter((item) => item.date && item.label)
    .sort((a, b) => a.date - b.date);
  const verified = projects
    .map((project) => project.verifiedAt)
    .filter(Boolean)
    .sort()
    .pop();

  const represented = new Set(
    projects.flatMap((project) => project.scope === "national" ? ALL_PROVINCES : [project.province])
  );
  els.metricProvinceLabel.textContent = archiveMode ? "归档覆盖地区" : "适用地区（含全国项目）";
  els.metricOpenLabel.textContent = archiveMode ? "历史归档项目" : "申报信息（含条件性窗口）";
  els.metricDeadlineLabel.textContent = archiveMode ? "最后截止" : "最近截止";
  els.metricVerifiedLabel.textContent = archiveMode ? "归档核验" : "最后核验";
  els.metricProvince.textContent = state.province === "全部" ? represented.size : (projects.length ? 1 : 0);
  els.metricOpen.textContent = openProjects.length;
  els.metricDeadline.textContent = deadlines.length ? deadlines[archiveMode ? deadlines.length - 1 : 0].label : "-";
  els.metricVerified.textContent = verified || "-";
}

function renderDeadlineList(projects) {
  const archiveMode = isArchiveEdition();
  const items = projects
    .filter((project) => archiveMode
      ? project.status === "archive"
      : ["open", "watch"].includes(projectStatus(project).status))
    .sort((a, b) => {
      const da = parseDeadline(a.deadline);
      const db = parseDeadline(b.deadline);
      if (!da && !db) return 0;
      if (!da) return 1;
      if (!db) return -1;
      return da - db;
    })
    .slice(0, 6);

  if (!items.length) {
    els.deadlineList.innerHTML = `<div class="empty">当前筛选条件下暂无明确申报节点。</div>`;
    return;
  }

  els.deadlineList.innerHTML = items.map((project) => `
    <article class="deadline-item">
      <span class="date-chip">${project.deadline}</span>
      <div>
        <strong>${project.province}｜${project.name}</strong>
        <p class="project-desc">${project.department}</p>
      </div>
      <a class="source-link" href="${project.url}" target="_blank" rel="noopener">${project.sourceLabel || "查看官方通知与指南"}</a>
    </article>
  `).join("");
}

function renderProjectList(projects) {
  if (!projects.length) {
    const edition = getEdition();
    if (isArchiveEdition(edition)) {
      els.projectList.innerHTML = `
        <div class="empty">
          ${edition.label}内容仅供查阅原申报信息和时间节点，不作为当前申报依据。
        </div>
      `;
      return;
    }
    els.projectList.innerHTML = `<div class="empty">当前筛选条件下暂无项目。</div>`;
    return;
  }

  els.projectList.innerHTML = projects.map((project) => `
    <article class="project-card">
      <div class="project-top">
        <div>
          <h4 class="project-title">${project.province}｜${project.name}</h4>
          <p class="project-desc">${project.department}</p>
        </div>
        <span class="status ${statusClass(projectStatus(project).status)}">${projectStatus(project).label}</span>
      </div>
      <div class="project-meta">
        <div class="meta"><span>申报截止</span><strong>${project.deadline}</strong></div>
        <div class="meta"><span>最后核验</span><strong>${project.verifiedAt}</strong></div>
        <div class="meta"><span>申报单位及负责人要求</span><strong>${project.applicant}</strong></div>
        <div class="meta"><span>医院相关研究方向</span><strong>${project.direction}</strong></div>
      </div>
      ${project.themeBasis ? `<p class="theme-note"><strong>主题关联：</strong>${(project.themes || []).join("、") || "其他医学方向"}<br /><span>${project.themeBasis}</span></p>` : ""}
      <p class="project-desc"><strong>申报提示：</strong>${project.collaboration}</p>
      <div class="source-links">
        <a class="source-link" href="${project.url}" target="_blank" rel="noopener">${project.sourceLabel || "查看官方通知与指南"}</a>
        ${(project.extraSources || []).map((source) => `<a class="source-link" href="${source.url}" target="_blank" rel="noopener">${source.label}</a>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderProvinceReviewNote() {
  const edition = getEdition();
  if (!ALL_PROVINCES.includes(state.province)) return;

  const hasProvinceProject = edition.projects.some((project) => (
    project.scope === "province" && project.province === state.province
  ));
  if (hasProvinceProject) return;

  const noteMap = edition.reviewNotes || {};
  const note = noteMap[state.province] || edition.defaultReviewNote;
  if (!note) return;
  els.projectList.insertAdjacentHTML("afterbegin", `
    <div class="empty">
      <strong>${state.province}省级申报信息核对</strong>
      <p>${note}</p>
    </div>
  `);
}

function renderArchiveHint() {
  const edition = getEdition();
  if (edition.id !== "2026-07") return;
  const list = DATA.archiveDocuments.map((item) => `<li>${item}</li>`).join("");
  els.projectList.insertAdjacentHTML("beforeend", `
    <div class="empty">
      <strong>相关历史资料</strong>
      <ul>${list}</ul>
    </div>
  `);
}

function render() {
  const edition = getEdition();
  const archiveMode = isArchiveEdition(edition);
  const projects = filteredProjects();

  els.pageTitle.textContent = edition.label;
  els.pageSubtitle.textContent = edition.note;
  els.provinceTitle.textContent = state.province === "全部" ? "全部省份" : `${state.province}地区`;
  els.provinceHint.textContent = state.province === "全部"
    ? "全国及地方项目；收录范围不等于各地完整项目清单。"
    : `当前显示${state.province}地方项目及全国适用项目。`;
  els.deadlineTitle.textContent = archiveMode ? `${edition.label.replace("归档", "")}归档节点` : "近期申报节点";
  els.currentOnlyBtn.disabled = archiveMode;
  els.currentOnlyBtn.checked = !archiveMode && state.currentOnly;
  els.themeSelect.value = state.theme;
  els.themeSelect.disabled = archiveMode;
  els.focusNotice.hidden = archiveMode;

  renderEditionSelect();
  renderProvinceList();
  renderMetrics(projects);
  renderDeadlineList(projects);
  renderProjectList(projects);
  renderProvinceReviewNote();
  renderArchiveHint();
}

els.editionSelect.addEventListener("change", (event) => {
  state.editionId = event.target.value;
  state.province = "全部";
  state.theme = "全部";
  state.query = "";
  els.searchInput.value = "";
  state.currentOnly = !isArchiveEdition();
  render();
});

els.provinceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-province]");
  if (!button) return;
  state.province = button.dataset.province;
  render();
});

els.currentOnlyBtn.addEventListener("change", (event) => {
  state.currentOnly = event.target.checked;
  render();
});

els.themeSelect.addEventListener("change", (event) => {
  state.theme = event.target.value;
  render();
});

document.querySelector("#septemberArchiveBtn").addEventListener("click", () => {
  state.editionId = "2026-09";
  state.province = "全部";
  state.theme = "全部";
  state.query = "四大慢病";
  els.searchInput.value = state.query;
  state.currentOnly = false;
  render();
});

els.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

render();

// Re-evaluate the published deadlines when a visitor returns to an open tab.
window.addEventListener("focus", render);
setInterval(render, 60000);
