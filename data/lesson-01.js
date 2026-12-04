window.LESSON_MODULES = window.LESSON_MODULES || [];

window.LESSON_MODULES.push({
  module_file: "data/lesson-01.js",
  lesson: {
    id: "lesson-1",
    lesson_code: "BAI-01",
    lesson_name: "Bài 1: Tiếng Trung giao tiếp trong công việc may mặc",
    description:
      "Nắm vững từ vựng cốt lõi, mẫu câu giao tiếp, hội thoại và ngữ pháp thực tế tại nhà máy may: quy trình gia công, năng lực sản xuất, báo giá và tiến độ giao hàng.",
    sort_order: 1,
    status: "active"
  },
  topics: [
    {
      id: "topic-1-1",
      lesson_id: "lesson-1",
      topic_code: "1.1",
      topic_name: "Chủ đề 1.1: Giới thiệu quy trình gia công",
      description:
        "Từ vựng, hội thoại, ngữ pháp và bài tập về quy trình nhận nguyên phụ liệu, làm mẫu, sản xuất, kiểm hàng và xuất hàng.",
      sort_order: 1
    },
    {
      id: "topic-1-2",
      lesson_id: "lesson-1",
      topic_code: "1.2",
      topic_name: "Chủ đề 1.2: Năng lực và quy mô nhà máy",
      description:
        "Từ vựng mô tả năng lực sản xuất, dây chuyền, nhân sự, thiết bị, chất lượng và đội ngũ QC của nhà máy.",
      sort_order: 2
    },
    {
      id: "topic-1-3",
      lesson_id: "lesson-1",
      topic_code: "1.3",
      topic_name: "Chủ đề 1.3: Giá cả và báo giá",
      description:
        "Từ vựng trao đổi về phí gia công, đơn giá, thuế, số lượng, chia lô và đàm phán thỏa thuận.",
      sort_order: 3
    },
    {
      id: "topic-1-4",
      lesson_id: "lesson-1",
      topic_code: "1.4",
      topic_name: "Chủ đề 1.4: Thời gian và tiến độ giao hàng",
      description:
        "Từ vựng quản lý thời gian nhận liệu, lịch sản xuất, tiến độ hoàn thành, đặt cọc và điều kiện giao hàng.",
      sort_order: 4
    }
  ],
  vocabularies: [
    // Chủ đề 1.1
    { id: "vocab-001", chinese: "来料加工", pinyin: "láiliào jiāgōng", vietnamese_meaning: "Gia công nhận nguyên liệu", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-002", chinese: "收料", pinyin: "shōuliào", vietnamese_meaning: "Nhận liệu", note: "Liên kết Chủ đề 1.1 & 1.4", audio_url: "", image_url: "", topic_codes: ["1.1", "1.4"] },
    { id: "vocab-003", chinese: "物料", pinyin: "wùliào", vietnamese_meaning: "Nguyên phụ liệu", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-004", chinese: "面料", pinyin: "miànliào", vietnamese_meaning: "Vải", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-005", chinese: "辅料", pinyin: "fǔliào", vietnamese_meaning: "Phụ liệu", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-006", chinese: "打样", pinyin: "dǎyàng", vietnamese_meaning: "Làm mẫu", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-007", chinese: "样衣", pinyin: "yàngyī", vietnamese_meaning: "Áo mẫu", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-008", chinese: "确认样", pinyin: "quèrènyàng", vietnamese_meaning: "Mẫu xác nhận", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-009", chinese: "生产", pinyin: "shēngchǎn", vietnamese_meaning: "Sản xuất", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-010", chinese: "验货", pinyin: "yànhuò", vietnamese_meaning: "Kiểm hàng", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-011", chinese: "出货", pinyin: "chūhuò", vietnamese_meaning: "Xuất hàng", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-012", chinese: "工艺单", pinyin: "gōngyìdān", vietnamese_meaning: "Phiếu công nghệ", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-013", chinese: "流程", pinyin: "liúchéng", vietnamese_meaning: "Quy trình", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-014", chinese: "负责", pinyin: "fùzé", vietnamese_meaning: "Phụ trách", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },
    { id: "vocab-015", chinese: "提供", pinyin: "tígōng", vietnamese_meaning: "Cung cấp", note: "", audio_url: "", image_url: "", topic_codes: ["1.1"] },

    // Chủ đề 1.2
    { id: "vocab-016", chinese: "产能", pinyin: "chǎnnéng", vietnamese_meaning: "Năng lực sản xuất", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-017", chinese: "月产量", pinyin: "yuèchǎnliàng", vietnamese_meaning: "Sản lượng tháng", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-018", chinese: "生产线", pinyin: "shēngchǎnxiàn", vietnamese_meaning: "Dây chuyền sản xuất", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-019", chinese: "工人", pinyin: "gōngrén", vietnamese_meaning: "Công nhân", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-020", chinese: "经验", pinyin: "jīngyàn", vietnamese_meaning: "Kinh nghiệm", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-021", chinese: "合作", pinyin: "hézuò", vietnamese_meaning: "Hợp tác", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-022", chinese: "客户", pinyin: "kèhù", vietnamese_meaning: "Khách hàng", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-023", chinese: "出口", pinyin: "chūkǒu", vietnamese_meaning: "Xuất khẩu", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-024", chinese: "工厂", pinyin: "gōngchǎng", vietnamese_meaning: "Nhà máy", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-025", chinese: "面积", pinyin: "miànjī", vietnamese_meaning: "Diện tích", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-026", chinese: "设备", pinyin: "shèbèi", vietnamese_meaning: "Thiết bị", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-027", chinese: "质量", pinyin: "zhìliàng", vietnamese_meaning: "Chất lượng", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-028", chinese: "品牌", pinyin: "pǐnpái", vietnamese_meaning: "Thương hiệu", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-029", chinese: "QC团队", pinyin: "QC tuánduì", vietnamese_meaning: "Đội QC", note: "", audio_url: "", image_url: "", topic_codes: ["1.2"] },
    { id: "vocab-030", chinese: "交期", pinyin: "jiāoqī", vietnamese_meaning: "Thời gian giao hàng", note: "Liên kết Chủ đề 1.2 & 1.4", audio_url: "", image_url: "", topic_codes: ["1.2", "1.4"] },

    // Chủ đề 1.3
    { id: "vocab-031", chinese: "加工费", pinyin: "jiāgōngfèi", vietnamese_meaning: "Phí gia công", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-032", chinese: "单价", pinyin: "dānjià", vietnamese_meaning: "Đơn giá", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-033", chinese: "总价", pinyin: "zǒngjià", vietnamese_meaning: "Tổng giá", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-034", chinese: "含税", pinyin: "hánshuì", vietnamese_meaning: "Bao gồm thuế", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-035", chinese: "不含税", pinyin: "bù hánshuì", vietnamese_meaning: "Không gồm thuế", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-036", chinese: "数量", pinyin: "shùliàng", vietnamese_meaning: "Số lượng", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-037", chinese: "增加", pinyin: "zēngjiā", vietnamese_meaning: "Tăng", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-038", chinese: "减少", pinyin: "jiǎnshǎo", vietnamese_meaning: "Giảm", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-039", chinese: "分批", pinyin: "fēnpī", vietnamese_meaning: "Chia lô", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-040", chinese: "一批", pinyin: "yī pī", vietnamese_meaning: "Một lô", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-041", chinese: "报价", pinyin: "bàojià", vietnamese_meaning: "Báo giá", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-042", chinese: "协议", pinyin: "xiéyì", vietnamese_meaning: "Thỏa thuận", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-043", chinese: "合适", pinyin: "héshì", vietnamese_meaning: "Phù hợp", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-044", chinese: "太高", pinyin: "tài gāo", vietnamese_meaning: "Quá cao", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },
    { id: "vocab-045", chinese: "商量", pinyin: "shāngliang", vietnamese_meaning: "Bàn bạc", note: "", audio_url: "", image_url: "", topic_codes: ["1.3"] },

    // Chủ đề 1.4
    { id: "vocab-046", chinese: "到料", pinyin: "dàoliào", vietnamese_meaning: "Nguyên liệu đến", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-047", chinese: "开始", pinyin: "kāishǐ", vietnamese_meaning: "Bắt đầu", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-048", chinese: "完成", pinyin: "wánchéng", vietnamese_meaning: "Hoàn thành", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-049", chinese: "工期", pinyin: "gōngqī", vietnamese_meaning: "Thời gian thi công/sản xuất", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-050", chinese: "提前", pinyin: "tíqián", vietnamese_meaning: "Sớm hơn", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-051", chinese: "按时", pinyin: "ànshí", vietnamese_meaning: "Đúng hạn", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-052", chinese: "延迟", pinyin: "yánchí", vietnamese_meaning: "Trì hoãn", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-053", chinese: "紧", pinyin: "jǐn", vietnamese_meaning: "Gấp", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-054", chinese: "安排", pinyin: "ānpái", vietnamese_meaning: "Sắp xếp", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-055", chinese: "确定", pinyin: "quèdìng", vietnamese_meaning: "Xác định", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-056", chinese: "日期", pinyin: "rìqī", vietnamese_meaning: "Ngày tháng", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-057", chinese: "定金", pinyin: "dìngjīn", vietnamese_meaning: "Đặt cọc", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] },
    { id: "vocab-058", chinese: "条件", pinyin: "tiáojiàn", vietnamese_meaning: "Điều kiện", note: "", audio_url: "", image_url: "", topic_codes: ["1.4"] }
  ],
  examples: [
    { id: "ex-001", vocabulary_id: "vocab-001", chinese_sentence: "我们主要做来料加工。", pinyin_sentence: "Wǒmen zhǔyào zuò láiliào jiāgōng.", vietnamese_translation: "Chúng tôi chủ yếu làm gia công nhận nguyên liệu.", audio_url: "" },
    { id: "ex-002", vocabulary_id: "vocab-002", chinese_sentence: "明天收料。", pinyin_sentence: "Míngtiān shōuliào.", vietnamese_translation: "Ngày mai nhận liệu.", audio_url: "" },
    { id: "ex-003", vocabulary_id: "vocab-003", chinese_sentence: "物料已经到工厂了。", pinyin_sentence: "Wùliào yǐjīng dào gōngchǎng le.", vietnamese_translation: "Nguyên phụ liệu đã đến nhà máy rồi.", audio_url: "" },
    { id: "ex-004", vocabulary_id: "vocab-004", chinese_sentence: "面料由贵公司提供。", pinyin_sentence: "Miànliào yóu guì gōngsī tígōng.", vietnamese_translation: "Vải do quý công ty cung cấp.", audio_url: "" },
    { id: "ex-005", vocabulary_id: "vocab-005", chinese_sentence: "辅料包括线、纽扣、拉链。", pinyin_sentence: "Fǔliào bāokuò xiàn, niǔkòu, lāliàn.", vietnamese_translation: "Phụ liệu bao gồm chỉ, cúc, khóa kéo.", audio_url: "" },
    { id: "ex-006", vocabulary_id: "vocab-006", chinese_sentence: "打样需要五天。", pinyin_sentence: "Dǎyàng xūyào wǔ tiān.", vietnamese_translation: "Làm mẫu cần 5 ngày.", audio_url: "" },
    { id: "ex-007", vocabulary_id: "vocab-007", chinese_sentence: "请寄样衣给我们。", pinyin_sentence: "Qǐng jì yàngyī gěi wǒmen.", vietnamese_translation: "Vui lòng gửi áo mẫu cho chúng tôi.", audio_url: "" },
    { id: "ex-008", vocabulary_id: "vocab-008", chinese_sentence: "大货按确认样生产。", pinyin_sentence: "Dàhuò àn quèrènyàng shēngchǎn.", vietnamese_translation: "Đại hàng sản xuất theo mẫu xác nhận.", audio_url: "" },
    { id: "ex-009", vocabulary_id: "vocab-009", chinese_sentence: "收到物料后安排生产。", pinyin_sentence: "Shōudào wùliào hòu ānpái shēngchǎn.", vietnamese_translation: "Sau khi nhận được nguyên phụ liệu sẽ sắp xếp sản xuất.", audio_url: "" },
    { id: "ex-010", vocabulary_id: "vocab-010", chinese_sentence: "验货合格后出货。", pinyin_sentence: "Yànhuò hégé hòu chūhuò.", vietnamese_translation: "Sau khi kiểm hàng đạt yêu cầu sẽ xuất hàng.", audio_url: "" },
    { id: "ex-011", vocabulary_id: "vocab-011", chinese_sentence: "下周三出货。", pinyin_sentence: "Xià zhōusān chūhuò.", vietnamese_translation: "Thứ Tư tuần sau xuất hàng.", audio_url: "" },
    { id: "ex-012", vocabulary_id: "vocab-012", chinese_sentence: "请提供工艺单。", pinyin_sentence: "Qǐng tígōng gōngyìdān.", vietnamese_translation: "Vui lòng cung cấp phiếu công nghệ.", audio_url: "" },
    { id: "ex-013", vocabulary_id: "vocab-013", chinese_sentence: "流程是：收料 → 出货。", pinyin_sentence: "Liúchéng shì: shōuliào → chūhuò.", vietnamese_translation: "Quy trình là: nhận liệu → xuất hàng.", audio_url: "" },
    { id: "ex-014", vocabulary_id: "vocab-014", chinese_sentence: "我们负责生产。", pinyin_sentence: "Wǒmen fùzé shēngchǎn.", vietnamese_translation: "Chúng tôi phụ trách sản xuất.", audio_url: "" },
    { id: "ex-015", vocabulary_id: "vocab-015", chinese_sentence: "贵公司提供面料和辅料。", pinyin_sentence: "Guì gōngsī tígōng miànliào hé fǔliào.", vietnamese_translation: "Quý công ty cung cấp vải và phụ liệu.", audio_url: "" }
  ],
  dialogues: [
    {
      id: "dlg-1-1",
      lesson_id: "lesson-1",
      topic_code: "1.1",
      title: "Giới thiệu quy trình gia công tại nhà máy",
      scenario_group: "Giới thiệu nhà máy",
      key_vocabulary_ids: ["vocab-001", "vocab-015", "vocab-004", "vocab-005", "vocab-014", "vocab-009", "vocab-013", "vocab-002", "vocab-006", "vocab-008", "vocab-010", "vocab-011"],
      lines: [
        { speaker: "Khách", chinese: "你好，我是XX公司的采购。你们主要做什么加工？", pinyin: "Nǐ hǎo, wǒ shì XX gōngsī de cǎigòu. Nǐmen zhǔyào zuò shénme jiāgōng?", vietnamese: "Xin chào, tôi là nhân viên thu mua của công ty XX. Các anh chủ yếu làm gia công gì?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "您好。我们主要做来料加工。贵公司提供面料和辅料，我们负责生产。", pinyin: "Nín hǎo. Wǒmen zhǔyào zuò láiliào jiāgōng. Guì gōngsī tígōng miànliào hé fǔliào, wǒmen fùzé shēngchǎn.", vietnamese: "Chào ngài. Chúng tôi chủ yếu nhận gia công nguyên liệu. Quý công ty cung cấp vải và phụ liệu, chúng tôi phụ trách sản xuất.", audio_url: "" },
        { speaker: "Khách", chinese: "流程是怎样的？", pinyin: "Liúchéng shì zěnyàng de?", vietnamese: "Quy trình thế nào?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "流程是：收料 → 打样 → 确认样 → 生产 → 验货 → 出货。", pinyin: "Liúchéng shì: shōuliào → dǎyàng → quèrènyàng → shēngchǎn → yànhuò → chūhuò.", vietnamese: "Quy trình là: nhận liệu → làm mẫu → xác nhận mẫu → sản xuất → kiểm hàng → xuất hàng.", audio_url: "" },
        { speaker: "Khách", chinese: "打样需要多久？", pinyin: "Dǎyàng xūyào duōjiǔ?", vietnamese: "Làm mẫu cần bao lâu?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "打样大概五天，确认样后我们安排大货生产。", pinyin: "Dǎyàng dàgài wǔ tiān, quèrènyàng hòu wǒmen ānpái dàhuò shēngchǎn.", vietnamese: "Làm mẫu khoảng 5 ngày, sau khi xác nhận mẫu chúng tôi sắp xếp sản xuất đại hàng.", audio_url: "" },
        { speaker: "Khách", chinese: "好的，请多关照。", pinyin: "Hǎo de, qǐng duō guānzhào.", vietnamese: "Được, mong được giúp đỡ.", audio_url: "" },
        { speaker: "Nhà máy", chinese: "合作愉快。", pinyin: "Hézuò yúkuài.", vietnamese: "Hợp tác vui vẻ.", audio_url: "" }
      ]
    }
  ],
  grammar: [
    {
      id: "gram-1-1-1",
      topic_code: "1.1",
      pattern_chinese: "主要 + 动词",
      pattern_pinyin: "zhǔyào + dòngcí",
      title: "Chủ yếu làm gì",
      examples: [
        { chinese: "我们主要做来料加工。", pinyin: "Wǒmen zhǔyào zuò láiliào jiāgōng.", vietnamese: "Chúng tôi chủ yếu làm gia công nguyên liệu." },
        { chinese: "我们主要生产衬衫和裤子。", pinyin: "Wǒmen zhǔyào shēngchǎn chènshān hé kùzi.", vietnamese: "Chúng tôi chủ yếu sản xuất sơ mi và quần." }
      ]
    },
    {
      id: "gram-1-1-2",
      topic_code: "1.1",
      pattern_chinese: "由 + 人/组织 + 动词",
      pattern_pinyin: "yóu + rén/zǔzhī + dòngcí",
      title: "Do ai / tổ chức nào phụ trách làm gì",
      examples: [
        { chinese: "面料由贵公司提供。", pinyin: "Miànliào yóu guì gōngsī tígōng.", vietnamese: "Vải do quý công ty cung cấp." },
        { chinese: "生产由我们负责。", pinyin: "Shēngchǎn yóu wǒmen fùzé.", vietnamese: "Sản xuất do chúng tôi phụ trách." }
      ]
    },
    {
      id: "gram-1-1-3",
      topic_code: "1.1",
      pattern_chinese: "A 是 B",
      pattern_pinyin: "A shì B",
      title: "Định nghĩa, mô tả quy trình hoặc tính chất",
      examples: [
        { chinese: "流程是：收料 → 打样 → 确认样 → 生产 → 验货 → 出货。", pinyin: "Liúchéng shì: shōuliào → dǎyàng → quèrènyàng → shēngchǎn → yànhuò → chūhuò.", vietnamese: "Quy trình là: nhận liệu → làm mẫu → xác nhận mẫu → sản xuất → kiểm hàng → xuất hàng." },
        { chinese: "我们是做来料加工的工厂。", pinyin: "Wǒmen shì zuò láiliào jiāgōng de gōngchǎng.", vietnamese: "Chúng tôi là nhà máy làm gia công nhận nguyên liệu." }
      ]
    },
    {
      id: "gram-1-1-4",
      topic_code: "1.1",
      pattern_chinese: "……后",
      pattern_pinyin: "…… hòu",
      title: "Sau khi……",
      examples: [
        { chinese: "确认样后我们安排生产。", pinyin: "Quèrènyàng hòu wǒmen ānpái shēngchǎn.", vietnamese: "Sau khi xác nhận mẫu chúng tôi sắp xếp sản xuất." },
        { chinese: "收料后开始打样。", pinyin: "Shōuliào hòu kāishǐ dǎyàng.", vietnamese: "Sau khi nhận liệu thì bắt đầu làm mẫu." }
      ]
    },
    {
      id: "gram-1-1-5",
      topic_code: "1.1",
      pattern_chinese: "需要 + 时间",
      pattern_pinyin: "xūyào + shíjiān",
      title: "Cần bao lâu",
      examples: [
        { chinese: "打样需要五天。", pinyin: "Dǎyàng xūyào wǔ tiān.", vietnamese: "Làm mẫu cần 5 ngày." },
        { chinese: "生产需要二十天。", pinyin: "Shēngchǎn xūyào èrshí tiān.", vietnamese: "Sản xuất cần 20 ngày." }
      ]
    },
    {
      id: "gram-1-1-6",
      topic_code: "1.1",
      pattern_chinese: "怎样 / 怎么样",
      pattern_pinyin: "zěnyàng / zěnmeyàng",
      title: "Câu hỏi như thế nào",
      examples: [
        { chinese: "流程是怎样的？", pinyin: "Liúchéng shì zěnyàng de?", vietnamese: "Quy trình thế nào?" },
        { chinese: "质量怎么样？", pinyin: "Zhìliàng zěnmeyàng?", vietnamese: "Chất lượng thế nào?" }
      ]
    }
  ],
  exercises: [
    // Điền từ
    { id: "exer-1-1-fill-1", topic_code: "1.1", exercise_type: "fill_blank", prompt_chinese: "我们主要做________加工。", prompt_pinyin: "Wǒmen zhǔyào zuò ________ jiāgōng.", answer_chinese: "来料", answer_pinyin: "láiliào" },
    { id: "exer-1-1-fill-2", topic_code: "1.1", exercise_type: "fill_blank", prompt_chinese: "贵公司________面料和辅料。", prompt_pinyin: "Guì gōngsī ________ miànliào hé fǔliào.", answer_chinese: "提供", answer_pinyin: "tígōng" },
    { id: "exer-1-1-fill-3", topic_code: "1.1", exercise_type: "fill_blank", prompt_chinese: "大货按________生产。", prompt_pinyin: "Dàhuò àn ________ shēngchǎn.", answer_chinese: "确认样", answer_pinyin: "quèrènyàng" },
    { id: "exer-1-1-fill-4", topic_code: "1.1", exercise_type: "fill_blank", prompt_chinese: "打样大概________五天。", prompt_pinyin: "Dǎyàng dàgài ________ wǔ tiān.", answer_chinese: "需要", answer_pinyin: "xūyào" },
    { id: "exer-1-1-fill-5", topic_code: "1.1", exercise_type: "fill_blank", prompt_chinese: "________合格后出货。", prompt_pinyin: "________ hégé hòu chūhuò.", answer_chinese: "验货", answer_pinyin: "yànhuò" },
    // Sắp xếp câu
    { id: "exer-1-1-order-1", topic_code: "1.1", exercise_type: "sentence_order", tokens: [{ chinese: "加工", pinyin: "jiāgōng" }, { chinese: "做", pinyin: "zuò" }, { chinese: "主要", pinyin: "zhǔyào" }, { chinese: "来料", pinyin: "láiliào" }, { chinese: "我们", pinyin: "Wǒmen" }], answer_chinese: "我们主要做来料加工。", answer_pinyin: "Wǒmen zhǔyào zuò láiliào jiāgōng." },
    { id: "exer-1-1-order-2", topic_code: "1.1", exercise_type: "sentence_order", tokens: [{ chinese: "提供", pinyin: "tígōng" }, { chinese: "贵公司", pinyin: "Guì gōngsī" }, { chinese: "辅料", pinyin: "fǔliào" }, { chinese: "面料", pinyin: "miànliào" }, { chinese: "和", pinyin: "hé" }], answer_chinese: "贵公司提供面料和辅料。", answer_pinyin: "Guì gōngsī tígōng miànliào hé fǔliào." },
    { id: "exer-1-1-order-3", topic_code: "1.1", exercise_type: "sentence_order", tokens: [{ chinese: "是", pinyin: "shì" }, { chinese: "流程", pinyin: "Liúchéng" }, { chinese: "怎样的", pinyin: "zěnyàng de" }, { chinese: "？", pinyin: "" }], answer_chinese: "流程是怎样的？", answer_pinyin: "Liúchéng shì zěnyàng de?" },
    { id: "exer-1-1-order-4", topic_code: "1.1", exercise_type: "sentence_order", tokens: [{ chinese: "后", pinyin: "hòu" }, { chinese: "生产", pinyin: "shēngchǎn" }, { chinese: "确认样", pinyin: "Quèrènyàng" }, { chinese: "安排", pinyin: "ānpái" }, { chinese: "我们", pinyin: "wǒmen" }], answer_chinese: "确认样后我们安排生产。", answer_pinyin: "Quèrènyàng hòu wǒmen ānpái shēngchǎn." },
    // Dịch Việt -> Trung
    { id: "exer-1-1-trans-1", topic_code: "1.1", exercise_type: "translate_vi_zh", vietnamese_prompt: "Chúng tôi chủ yếu nhận gia công nguyên liệu.", answer_chinese: "我们主要做来料加工。", answer_pinyin: "Wǒmen zhǔyào zuò láiliào jiāgōng." },
    { id: "exer-1-1-trans-2", topic_code: "1.1", exercise_type: "translate_vi_zh", vietnamese_prompt: "Quý công ty cung cấp vải, chúng tôi phụ trách sản xuất.", answer_chinese: "贵公司提供面料，我们负责生产。", answer_pinyin: "Guì gōngsī tígōng miànliào, wǒmen fùzé shēngchǎn." },
    { id: "exer-1-1-trans-3", topic_code: "1.1", exercise_type: "translate_vi_zh", vietnamese_prompt: "Quy trình là: nhận liệu → làm mẫu → xác nhận mẫu → sản xuất → kiểm hàng → xuất hàng.", answer_chinese: "流程是：收料 → 打样 → 确认样 → 生产 → 验货 → 出货。", answer_pinyin: "Liúchéng shì: shōuliào → dǎyàng → quèrènyàng → shēngchǎn → yànhuò → chūhuò." },
    { id: "exer-1-1-trans-4", topic_code: "1.1", exercise_type: "translate_vi_zh", vietnamese_prompt: "Làm mẫu cần bao lâu?", answer_chinese: "打样需要多久？", answer_pinyin: "Dǎyàng xūyào duōjiǔ?" },
    { id: "exer-1-1-trans-5", topic_code: "1.1", exercise_type: "translate_vi_zh", vietnamese_prompt: "Sau khi xác nhận mẫu, chúng tôi sắp xếp sản xuất đại hàng.", answer_chinese: "确认样后我们安排大货生产。", answer_pinyin: "Quèrènyàng hòu wǒmen ānpái dàhuò shēngchǎn." },
    // Trả lời câu hỏi
    { id: "exer-1-1-qa-1", topic_code: "1.1", exercise_type: "qa", question_chinese: "你们主要做什么加工？", question_pinyin: "Nǐmen zhǔyào zuò shénme jiāgōng?", answer_chinese: "我们主要做来料加工。", answer_pinyin: "Wǒmen zhǔyào zuò láiliào jiāgōng." },
    { id: "exer-1-1-qa-2", topic_code: "1.1", exercise_type: "qa", question_chinese: "流程是怎样的？", question_pinyin: "Liúchéng shì zěnyàng de?", answer_chinese: "收料 → 打样 → 确认样 → 生产 → 验货 → 出货。", answer_pinyin: "Shōuliào → dǎyàng → quèrènyàng → shēngchǎn → yànhuò → chūhuò." },
    { id: "exer-1-1-qa-3", topic_code: "1.1", exercise_type: "qa", question_chinese: "打样需要多久？", question_pinyin: "Dǎyàng xūyào duōjiǔ?", answer_chinese: "大概五天。", answer_pinyin: "Dàgài wǔ tiān." },
    { id: "exer-1-1-qa-4", topic_code: "1.1", exercise_type: "qa", question_chinese: "面料和辅料谁提供？", question_pinyin: "Miànliào hé fǔliào shéi tígōng?", answer_chinese: "贵公司提供。", answer_pinyin: "Guì gōngsī tígōng." },
    { id: "exer-1-1-qa-5", topic_code: "1.1", exercise_type: "qa", question_chinese: "大货按什么生产？", question_pinyin: "Dàhuò àn shénme shēngchǎn?", answer_chinese: "按确认样生产。", answer_pinyin: "Àn quèrènyàng shēngchǎn." },
    // Bài tập nói
    {
      id: "exer-1-1-speak-1",
      topic_code: "1.1",
      exercise_type: "speaking",
      instruction_vietnamese: "Giới thiệu quy trình gia công của nhà máy trong 6 câu, dùng đủ 6 từ bắt buộc.",
      required_keywords: [
        { chinese: "来料加工", pinyin: "láiliào jiāgōng" },
        { chinese: "收料", pinyin: "shōuliào" },
        { chinese: "打样", pinyin: "dǎyàng" },
        { chinese: "确认样", pinyin: "quèrènyàng" },
        { chinese: "生产", pinyin: "shēngchǎn" },
        { chinese: "出货", pinyin: "chūhuò" }
      ]
    }
  ]
});