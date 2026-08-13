const ALL_PROVINCES = [
  "北京", "上海", "天津", "重庆", "河北", "山西", "内蒙古", "辽宁", "吉林", "黑龙江",
  "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北", "湖南", "广东",
  "广西", "海南", "四川", "贵州", "云南", "西藏", "陕西", "甘肃", "青海", "宁夏", "新疆"
];

const NATIONAL_AUGUST_PROJECTS = [
  {
    province: "全国通用",
    scope: "national",
    name: "国家高性能医疗器械创新中心2026年开放基金暨智影联创平台（第二批）项目",
    department: "国家高性能医疗器械创新中心",
    status: "open",
    statusLabel: "当前可关注",
    deadline: "2026-08-14 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重点面向各省市县级医院及相关单位；需按指南提交纸质材料和电子文档。",
    direction: "智慧影像、人工智能和深度学习相关临床研究；更适合影像医学、医工交叉和医院科研平台。",
    collaboration: "可作为医院科研项目库中的全国开放基金入口；与IVD常规检测关联较弱，建议仅面向有AI医学影像或多模态诊疗合作基础的医院沟通。",
    url: "https://www.nmed.org.cn/Content/kjgg/kfjj/2026-07/147362.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "重点新材料研发及应用国家科技重大专项2026年度第二批项目",
    department: "科学技术部 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需结合指南评估",
    deadline: "2026-08-16 16:00",
    verifiedAt: "2026-08-09",
    applicant: "企业、科研院所、高校、新型研发机构等；由相应推荐单位推荐。",
    direction: "适合关键材料、传感器件、芯片、耗材材料或仪器关键部件等方向。",
    collaboration: "医院侧可作为应用验证和临床场景合作单位；不建议将普通临床验证包装为新材料项目。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260703/5841.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "国家重点研发计划“发育编程及其代谢调节”“合成生物学”重点专项2026年度项目",
    department: "国家自然科学基金委员会 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需结合指南评估",
    deadline: "2026-09-01 16:00",
    verifiedAt: "2026-08-09",
    applicant: "科研院所、高校、企业等可作为牵头或参与单位；医院可参与机制研究、样本队列和临床问题凝练。",
    direction: "适合合成生物学、疾病机制、关键试剂材料、生物制造或诊断底层技术。",
    collaboration: "建议先做指南匹配表，确认科学问题、任务指标和联合体分工后再投入申报。",
    url: "https://service.most.gov.cn/kjjh_tztg_all/20260720/5842.html"
  },
  {
    province: "全国通用",
    scope: "national",
    name: "国家网络空间安全国家科技重大专项第三批项目（公开类）",
    department: "国家网络空间安全重大专项管理办公室 / 国家科技管理信息系统",
    status: "watch",
    statusLabel: "需结合指南评估",
    deadline: "2026-09-01 16:00",
    verifiedAt: "2026-08-09",
    applicant: "符合指南的科研机构、高校、企业等；需通过推荐单位组织推荐。",
    direction: "适合医院数据安全、医学数据流通、检验/病理/科研数据治理等信息安全方向，不属于常规IVD项目。",
    collaboration: "仅建议面向有医院信息中心、科研数据平台或医学AI数据安全合作基础的客户沟通。",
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
    statusLabel: "当前可关注",
    deadline: "2026-08-17 17:00",
    verifiedAt: "2026-08-10",
    applicant: "北京地区医疗、教学、科研机构及中医药企业；天津、河北相关单位可按指南作为一般项目依托单位申报不资助项目。",
    direction: "重点项目、区域项目、一般项目、青年项目、延续项目；研究方向覆盖中医药循证研究、中西医协同、中医药交叉创新、中药和器械装备、康复、护理等。",
    collaboration: "适合中医医院、综合医院中医科及医工交叉团队围绕检测评价、智能辅助诊疗、器械装备和临床转化场景沟通；需注意该项目偏中医药体系。",
    url: "https://zyj.beijing.gov.cn/zwgk/2024zcwj/202607/t20260722_4778607.html"
  },
  {
    province: "上海",
    scope: "province",
    name: "上海市科技管理信息系统在申报项目",
    department: "上海市科学技术委员会",
    status: "watch",
    statusLabel: "系统跟踪",
    deadline: "2026-10-31 16:30",
    verifiedAt: "2026-08-10",
    applicant: "以上海市科技管理信息系统具体指南为准；医院、高校、科研机构、企业需按项目类型确认申报资格。",
    direction: "截至核验时，系统显示“上海伙伴科研计划”等项目仍在申报中；生物医药、科学仪器等前期指南已过期，不作为当前新申报机会。",
    collaboration: "建议对上海医院客户先按国际合作、科研合作和成果转化场景做方向筛选，再进入系统核对具体指南；不直接包装为IVD专项。",
    url: "https://svc20.stcsm.sh.gov.cn/project"
  },
  {
    province: "广东",
    scope: "province",
    name: "深圳市2026年度基础研究专项自然科学基金计划青年项目",
    department: "深圳市科技创新局",
    status: "open",
    statusLabel: "当前可关注",
    deadline: "2026-08-31 16:00",
    verifiedAt: "2026-08-10",
    applicant: "深圳市相关单位自主申报，原则上使用项目负责人账号登录深圳市科技业务管理系统在线填报。",
    direction: "基础研究青年项目，适合深圳医院青年PI围绕临床问题、标志物、检测方法、医学数据和转化前研究开展课题储备。",
    collaboration: "可作为深圳医院青年PI科研储备入口；优利特侧以方法学、样本检测方案和研究设计沟通为主，不作为产品注册或销售项目表达。",
    url: "https://stic.sz.gov.cn/gkmlpt/content/12/12871/post_12871215.html"
  },
  {
    province: "浙江",
    scope: "province",
    name: "2027年度浙江省自然科学基金项目",
    department: "浙江省科学技术厅 / 浙江省自然科学基金委员会",
    status: "open",
    statusLabel: "当前可关注",
    deadline: "2026-08-24 17:30",
    verifiedAt: "2026-08-09",
    applicant: "医院、高校、科研院所PI牵头；企业可作为合作单位或技术支持方。",
    direction: "适合围绕临床问题开展标志物、检测方法、仪器算法、样本队列和机制研究。",
    collaboration: "优利特可提供公开合规的技术平台沟通、方法学支持、样本检测方案讨论和院企联合课题协作。",
    url: "https://zjnsf.kjt.zj.gov.cn/insiis7/api/site/v1/post/detail?categoryId=2018515&postId=1529810612492697600"
  },
  {
    province: "重庆",
    scope: "province",
    name: "2026年度技术创新与应用发展重大专项项目",
    department: "重庆市科学技术局",
    status: "open",
    statusLabel: "临近截止",
    deadline: "2026-08-10 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重庆市内符合条件的项目承担单位；具体指南和流程需登录“渝快办”科创服务查看。",
    direction: "支持人工智能、高端器件与芯片、核心软件、先进制造、生物医药专项。",
    collaboration: "适合重庆医院与企业围绕生物医药、医学AI、检测装备或临床应用场景做紧急匹配；时间非常紧，优先处理已有申报基础的团队。",
    url: "https://kjj.cq.gov.cn/zwxx_176/tzgg/202607/t20260710_15812932.html"
  },
  {
    province: "河南",
    scope: "province",
    name: "2026年度省级科技研发计划联合基金（学科类）项目",
    department: "河南省科学技术厅 / 河南省财政厅",
    status: "open",
    statusLabel: "当前可关注",
    deadline: "2026-08-25 18:00",
    verifiedAt: "2026-08-09",
    applicant: "重点面向高等院校、科研院所等基础研究、应用研究和交叉学科协同攻关主体。",
    direction: "适合医院与高校/科研院所围绕临床问题、应用基础研究、交叉学科方向开展合作。",
    collaboration: "优利特可协助医院和高校凝练检测方法、临床样本、诊断指标或转化应用场景；需先核对指南资助领域。",
    url: "https://kjt.henan.gov.cn/2026/07-08/3373667.html"
  },
  {
    province: "广西",
    scope: "province",
    name: "2027年广西科技计划项目申报指南（第一版）",
    department: "广西壮族自治区科学技术厅",
    status: "open",
    statusLabel: "当前可关注",
    deadline: "2026-08-21 18:00",
    verifiedAt: "2026-08-10",
    applicant: "广西区内医院、高校、科研院所、企业等按指南组织申报；推荐单位须按系统节点完成推荐。",
    direction: "本批为“赋能”行动计划（广西重点研发计划），涵盖社会发展、前沿技术、科技人才、对外合作等方向；医疗健康相关方向需登录桂科管系统核对指南。",
    collaboration: "适合广西医院与企业围绕临床需求、检测技术、医学AI、诊疗场景和成果转化开展联合申报；建议先由医院科研处核对系统指南和推荐权限。",
    url: "https://www.gxnu.edu.cn/2026/0721/c1441a347421/page.htm"
  },
  {
    province: "广西",
    scope: "province",
    name: "广西科技“夯基”行动计划（基金类项目/广西自然科学基金青年科学基金）",
    department: "广西壮族自治区科学技术厅",
    status: "watch",
    statusLabel: "发布跟踪",
    deadline: "待自治区科技厅正式发布",
    verifiedAt: "2026-08-10",
    applicant: "预计面向符合条件的广西依托单位科研人员；青年科学基金具体年龄、类别和限项以正式指南为准。",
    direction: "高校通知提示“夯基”行动计划（基金类项目）将后续发布；青年科学基金属于广西自然科学基金体系，应作为本月重点监测项。",
    collaboration: "当前不建议对医院承诺已开放申报；可提前与广西医院青年PI储备基础研究题目，待正式指南发布后补齐截止时间和官方链接。",
    url: "https://nnfx.glut.edu.cn/kjglb/info/1009/1572.htm"
  },
  {
    province: "福建",
    scope: "province",
    name: "2026年福建省卫生健康重大科研专项",
    department: "福建省卫生健康委员会",
    status: "watch",
    statusLabel: "已提交后续跟进",
    deadline: "2026-08-14 17:00",
    verifiedAt: "2026-08-09",
    applicant: "申报单位提交节点已在7月31日结束；8月14日为推荐单位推荐截止，8月20日为纸质材料受理截止。",
    direction: "围绕疾病防治重大需求和临床研究关键技术，鼓励医疗卫生机构、高校、科研院所及企业协同攻关。",
    collaboration: "不作为新启动申报机会；仅适合已经提交系统材料的福建医院继续补齐推荐、纸质材料和合作协议。",
    url: "https://wjw.fujian.gov.cn/jggk/csxx/kjjyc/yxyj/202607/t20260707_7174968.htm"
  }
];

function augustProjects() {
  return [...NATIONAL_AUGUST_PROJECTS, ...PROVINCE_AUGUST_PROJECTS];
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
    collaboration: "7月归档项目；当时仅适合已有医院PI、数据基础和AI能力的院企联合团队，不作为当前新申报入口。",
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
    collaboration: "北京7月简报中的企业型入口；当时建议优先核企业资格，再决定是否与医院联合做临床场景验证。",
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
    direction: "科学仪器、软件、关键部件、试剂耗材和性能验证平台；可结合血球、尿液、流式、病理、POCT设备与软件。",
    collaboration: "上海7月简报中的仪器方向入口；优利特可围绕检测平台、关键部件和方法学验证与医院/科研单位沟通。",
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
    direction: "更适合仪器核心部件、光学器件、AI开发平台等关键技术，不宜包装为普通试剂临床验证。",
    collaboration: "上海7月中旬简报中的重点跟踪入口；适合已有平台和技术积累的院企联合团队。",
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
    collaboration: "这不是正式项目申报，而是把临床痛点写入后续指南的前置机会；页面保留为历史沟通依据。",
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
    collaboration: "7月简报判断为平台型布局，不适合临时从零申报；适合作为后续联合实验室或研发中心储备方向。",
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
    collaboration: "这不是普通财政纵向课题，而是医院临床需求向产品转化的入口；适合医院提出需求、企业配合完善技术和注册转化路径。",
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
    collaboration: "7月归档时仍在申报流程中，需以专项指南核对IVD适配度；不建议将普通临床验证直接等同于重点研发项目。",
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
    collaboration: "偏人才与产业化，不是普通临床验证项目；适合已有湖北主体、团队和知识产权基础的企业或临床医学研究平台。",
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
    collaboration: "福建7月简报中的企业型入口；IVD企业需结合AI检测平台或数据应用等产业方向判断，不宜直接包装为普通试剂项目。",
    url: "https://kjt.fujian.gov.cn/xxgk/tzgg/202607/t20260714_7177878.htm"
  },
  {
    province: "福建",
    scope: "province",
    name: "福建省医疗卫生领域科技创新联合资金项目",
    department: "福建省科学技术厅 / 福建省卫生健康委员会",
    status: "archive",
    statusLabel: "已提交项目跟进",
    deadline: "2026-07-24 18:00",
    verifiedAt: "2026-08-10",
    applicant: "申报节点已结束；仅适用于合作医院已经完成院内/系统提交的项目继续跟推荐流程。",
    direction: "医疗卫生临床研究、检验AI、病理AI、慢病和基层POCT等临床问题。",
    collaboration: "不作为新启动申报机会；归档页保留推荐节点和后续材料跟进口径。",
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
    collaboration: "属于指南建议征集，不是直接立项申报；适合作为西藏医院与企业后续凝练题目的历史参考。",
    url: "https://sti.xizang.gov.cn/xxgk/fdzdgk/tzgg/202506/t20250628_486771.html"
  }
];

function julyProjects() {
  return JULY_ARCHIVE_PROJECTS;
}

const DEFAULT_PROVINCE_REVIEW_NOTE = "截至2026-08-10，暂未核到仍在申报窗口且适合医院/IVD协作的省级公开项目；本页先展示全国通用项目，后续继续跟踪省科技厅、卫健委、药监局和科研管理平台。";

const DEFAULT_JULY_REVIEW_NOTE = "7月归档核对：未在本页单列省级项目的地区，原始简报未核到当时仍在窗口期且适合医院/IVD协作的本地纵向申报项目；页面保留全国AI专项作为当月共同入口，并保留后续监测方向。";

const JULY_PROVINCE_REVIEW_NOTES = {
  "天津": "7月核对未发现仍在窗口期的本地IVD强相关项目；主要保留国家AI专项和天津市科技局、生物医药方向的后续监测入口。",
  "河北": "7月未核到仍在窗口期的省级IVD纵向项目；医疗器械临床创新成果转化和国家AI专项作为跟踪方向。",
  "山西": "7月已过先投后股和重大专项建议征集窗口，未核到可新报的省级IVD项目；建议转入成果转化储备。",
  "内蒙古": "7月未核到仍在窗口期的IVD强相关项目；社会公益和重大疾病防治方向作为后续监测。",
  "吉林": "7月未核到仍在窗口期的省级IVD项目；保留科技发展计划、医药健康和卫生健康科技能力提升方向跟踪。",
  "浙江": "7月未核到明确仍在窗口期的省级IVD强相关项目；以国家AI专项和后续省重点研发储备为主。",
  "安徽": "7月未核到明确仍在窗口期的省级IVD项目；重点关注合肥人工智能、生命健康和医工交叉方向。",
  "江西": "7月重点研发计划已过申报期；未核到仍可新报的省级IVD窗口，转入后续重点研发和社会发展方向监测。",
  "山东": "7月未核到明确仍在窗口期的省级IVD项目；主要保留国家AI专项和山东省科技厅后续通知入口。",
  "河南": "7月未核到明确仍在窗口期的省级IVD项目；可围绕河南医院资源选择性准备国家AI专项和后续省级项目。",
  "湖南": "7月未核到仍在窗口期的省级IVD强相关项目；以国家AI专项和省科技厅后续医药健康、人工智能窗口为主。",
  "广西": "7月未核到仍在窗口期的省级IVD财政项目；自筹经费项目和卫生健康自筹课题窗口已过，继续监测科技计划。",
  "海南": "7月未核到仍在窗口期的省级纵向课题；创新医疗器械注册生产政策属于转化支持，不列为科研项目。",
  "四川": "7月主要跟进国家AI专项；未单列本地项目，建议持续监测科技攻关、重点研发和医疗健康方向。",
  "贵州": "7月未核到仍在窗口期的省级IVD项目；持续监测成果转化、基础研究和卫健委科研项目。",
  "云南": "7月基础研究和生物医药重点领域窗口已在月中结束；未核到仍可新报的IVD强相关项目。",
  "陕西": "7月未核到仍在窗口期的省级IVD项目；后续关注秦创原、人工智能和医疗健康方向。",
  "甘肃": "7月未核到仍在窗口期的省级IVD项目；后续关注生物医药、医疗器械、人工智能和临床医学。",
  "青海": "7月科研纵向项目层面未核到仍可新报的强相关入口；体外诊断试剂挂网属于市场准入，不列入科研归档。",
  "宁夏": "7月未核到仍在窗口期的IVD项目；关注自然科学基金、成果转化和医疗卫生方向后续窗口。",
  "新疆": "7月科技计划新申报窗口有限；科学技术奖和采购/成果转化不列为纵向科研项目。"
};

const PROVINCE_REVIEW_NOTES = {
  "天津": "截至2026-08-10，暂未核到仍在窗口期的天津市级医院/IVD相关纵向项目；建议本月先看全国通用项目，并继续跟踪市科技局、市卫健委及中医药相关通知。",
  "河北": "截至2026-08-10，暂未核到河北省级可新报项目；已过期项目不展示为当前机会，建议重点关注全国通用项目和京津冀协同类中医药/医疗健康项目。",
  "山西": "截至2026-08-10，公开检索到的山西卫生健康重大专项项目建议征集已过期，暂不作为当前可申报项目展示。",
  "内蒙古": "截至2026-08-10，暂未核到内蒙古本月仍可新报的省级医院/IVD相关项目；建议跟踪自治区科技厅社会公益、卫生健康方向后续批次。",
  "辽宁": "截至2026-08-10，辽宁省科技重大专项公开申报窗口已过，暂不作为当前可新报项目展示。",
  "吉林": "截至2026-08-10，吉林卫生健康科技能力提升计划已进入拟立项/公示阶段，暂不作为当前可新报项目展示。",
  "黑龙江": "截至2026-08-10，黑龙江省重点研发计划医疗健康专项和中医药科研课题公开窗口均已过，暂不作为当前可新报项目展示。",
  "江苏": "截至2026-08-10，江苏省前沿技术研发计划（卫生健康）和省科技重大专项公开申报窗口已过，暂不作为当前可新报项目展示。",
  "安徽": "截至2026-08-10，暂未核到安徽省本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪省科技厅、省卫健委后续批次。",
  "江西": "截至2026-08-10，暂未核到江西省本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪省科技厅、省卫健委后续批次。",
  "山东": "截至2026-08-10，山东省重点研发计划（成果找市场）第一批已过申报/答辩节点，暂不作为当前可新报项目展示。",
  "湖北": "截至2026-08-10，湖北省级重点研发、重大科技项目和卫生健康科技项目公开申报窗口已过，暂不作为当前可新报项目展示。",
  "湖南": "截至2026-08-10，湖南省重点研发计划、生物医药及医疗器械相关窗口已过或已立项，暂不作为当前可新报项目展示。",
  "海南": "截至2026-08-10，暂未核到海南省本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪省科技厅、省卫健委后续批次。",
  "四川": "截至2026-08-10，暂未核到四川省本月仍在窗口期且适合医院/IVD协作的省级公开项目；建议继续跟踪科技厅重大专项、核医疗及医药健康方向。",
  "贵州": "截至2026-08-10，贵州基础研究和卫健委科技基金公开窗口已过或已立项，暂不作为当前可新报项目展示。",
  "云南": "截至2026-08-10，云南医疗卫生领域科技计划已进入拟立项公示阶段；动态申报类项目需进入省科技管理系统核对具体储备规则。",
  "西藏": "截至2026-08-10，暂未核到西藏本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪自治区科技厅、卫健委后续批次。",
  "陕西": "截至2026-08-10，药品监管科学研究项目公开窗口已过；科技副总横向科研项目认定仍有节点但更偏企业人才/横向项目认定，不列为医院共享主推项目。",
  "甘肃": "截至2026-08-10，暂未核到甘肃本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪省科技厅重大专项和重点研发计划后续批次。",
  "青海": "截至2026-08-10，青海省级科技计划含卫生健康、医疗器械和高原医学方向，但当前公开信息未核到新的本月申报节点；暂作跟踪。",
  "宁夏": "截至2026-08-10，暂未核到宁夏本月仍在窗口期且适合医院/IVD协作的省级公开项目；自然科学基金等窗口需等待新年度通知。",
  "新疆": "截至2026-08-10，暂未核到新疆本月仍在窗口期且适合医院/IVD协作的省级公开项目；继续跟踪自治区卫健委科技计划和科技厅后续批次。"
};

const DATA = {
  currentDate: "2026-08-10",
  editions: [
    {
      id: "2026-08",
      label: "2026年8月版",
      note: "当前工作版：全国通用项目覆盖所有省份；已核到省级窗口的地区单独补充本省项目。",
      provinces: ALL_PROVINCES,
      projects: augustProjects()
    },
    {
      id: "2026-07",
      label: "2026年7月归档",
      note: "历史归档版：已补充7月原始简报中的项目、指南征集和跟进结论，不作为当前可申报清单。",
      provinces: ALL_PROVINCES,
      projects: julyProjects()
    }
  ],
  archiveDocuments: [
    "北京地区IVD可参与纵向课题简版_20260705.docx",
    "浙江地区IVD可参与纵向课题简版_20260729.docx",
    "第一批省市纵向课题简版_20260716",
    "其他省区纵向课题简版_20260719"
  ]
};

const state = {
  editionId: DATA.editions[0].id,
  province: "全部",
  currentOnly: true,
  query: ""
};

const els = {
  editionSelect: document.querySelector("#editionSelect"),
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
  return new Date(Number(y), Number(m) - 1, Number(d), Number(hh), Number(mm));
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
    if (state.currentOnly && project.status === "expired") return false;
    if (!q) return true;
    return [
      project.province,
      project.name,
      project.department,
      project.direction,
      project.applicant,
      project.collaboration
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
  const archiveMode = edition.id === "2026-07";
  const openProjects = archiveMode
    ? projects.filter((project) => project.status === "archive")
    : projects.filter((project) => project.status === "open" || project.status === "watch");
  const deadlines = openProjects
    .map((project) => parseDeadline(project.deadline))
    .filter(Boolean)
    .sort((a, b) => a - b);
  const verified = projects
    .map((project) => project.verifiedAt)
    .filter(Boolean)
    .sort()
    .pop();

  const represented = new Set(
    projects.flatMap((project) => project.scope === "national" ? ALL_PROVINCES : [project.province])
  );
  els.metricProvinceLabel.textContent = archiveMode ? "归档覆盖地区" : "有信息地区";
  els.metricOpenLabel.textContent = archiveMode ? "7月归档项目" : "可关注项目";
  els.metricDeadlineLabel.textContent = archiveMode ? "最后截止" : "最近截止";
  els.metricVerifiedLabel.textContent = archiveMode ? "归档核验" : "最后核验";
  els.metricProvince.textContent = state.province === "全部" ? represented.size : 1;
  els.metricOpen.textContent = openProjects.length;
  els.metricDeadline.textContent = deadlines.length ? formatDate(deadlines[0]) : "-";
  els.metricVerified.textContent = verified || "-";
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function renderDeadlineList(projects) {
  const archiveMode = getEdition().id === "2026-07";
  const items = projects
    .filter((project) => archiveMode
      ? project.status === "archive"
      : project.status === "open" || project.status === "watch")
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
    els.deadlineList.innerHTML = `<div class="empty">当前筛选条件下暂无临近截止项目。</div>`;
    return;
  }

  els.deadlineList.innerHTML = items.map((project) => `
    <article class="deadline-item">
      <span class="date-chip">${project.deadline}</span>
      <div>
        <strong>${project.province}｜${project.name}</strong>
        <p class="project-desc">${project.department}</p>
      </div>
      <a class="source-link" href="${project.url}" target="_blank" rel="noopener">${project.sourceLabel || "查看官方通知"}</a>
    </article>
  `).join("");
}

function renderProjectList(projects) {
  if (!projects.length) {
    const edition = getEdition();
    if (edition.id === "2026-07") {
      els.projectList.innerHTML = `
        <div class="empty">
          2026年7月内容目前作为历史归档保留。可在资料目录中查看已生成的 Word 简报；进入当月发布前需要重新核验截止时间和官方链接。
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
        <span class="status ${statusClass(project.status)}">${project.statusLabel}</span>
      </div>
      <div class="project-meta">
        <div class="meta"><span>申报截止</span><strong>${project.deadline}</strong></div>
        <div class="meta"><span>最后核验</span><strong>${project.verifiedAt}</strong></div>
        <div class="meta"><span>适合申报主体</span><strong>${project.applicant}</strong></div>
        <div class="meta"><span>医院可关注方向</span><strong>${project.direction}</strong></div>
      </div>
      <p class="project-desc"><strong>优利特可协作方式：</strong>${project.collaboration}</p>
      <a class="source-link" href="${project.url}" target="_blank" rel="noopener">${project.sourceLabel || "查看官方通知"}</a>
    </article>
  `).join("");
}

function renderProvinceReviewNote() {
  const edition = getEdition();
  if (edition.id !== "2026-08" && edition.id !== "2026-07") return;
  if (!ALL_PROVINCES.includes(state.province)) return;

  const hasProvinceProject = edition.projects.some((project) => (
    project.scope === "province" && project.province === state.province
  ));
  if (hasProvinceProject) return;

  const noteMap = edition.id === "2026-07" ? JULY_PROVINCE_REVIEW_NOTES : PROVINCE_REVIEW_NOTES;
  const note = noteMap[state.province]
    || (edition.id === "2026-07" ? DEFAULT_JULY_REVIEW_NOTE : DEFAULT_PROVINCE_REVIEW_NOTE);
  els.projectList.insertAdjacentHTML("afterbegin", `
    <div class="empty">
      <strong>${state.province}省级窗口核对</strong>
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
      <strong>已整理资料位置</strong>
      <ul>${list}</ul>
    </div>
  `);
}

function render() {
  const edition = getEdition();
  const archiveMode = edition.id === "2026-07";
  const projects = filteredProjects();

  els.pageTitle.textContent = edition.label;
  els.pageSubtitle.textContent = edition.note;
  els.provinceTitle.textContent = state.province === "全部" ? "全部省份" : `${state.province}地区`;
  els.provinceHint.textContent = state.province === "全部"
    ? "选择左侧省份后查看该地区项目。"
    : `当前显示${state.province}地区项目。`;
  els.deadlineTitle.textContent = archiveMode ? "7月归档节点" : "临近截止提醒";
  els.currentOnlyBtn.disabled = archiveMode;
  els.currentOnlyBtn.classList.toggle("active", !archiveMode && state.currentOnly);
  els.currentOnlyBtn.textContent = archiveMode
    ? "历史归档模式"
    : state.currentOnly ? "只看当前可关注" : "显示全部状态";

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
  state.currentOnly = state.editionId !== "2026-07";
  render();
});

els.provinceList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-province]");
  if (!button) return;
  state.province = button.dataset.province;
  render();
});

els.currentOnlyBtn.addEventListener("click", () => {
  state.currentOnly = !state.currentOnly;
  render();
});

els.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

render();
