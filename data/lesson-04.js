window.LESSON_MODULES = window.LESSON_MODULES || [];

window.LESSON_MODULES.push({
  module_file: "data/lesson-04.js",
  lesson: {
    id: "lesson-4",
    lesson_code: "BAI-04",
    lesson_name: "Bài 4: Phí gia công và số lượng đặt hàng",
    description:
      "Nắm vững từ vựng, hội thoại, ngữ pháp và bài tập giao tiếp về tính toán phí gia công, đơn giá, tổng giá, thuế, đàm phán chiết khấu theo số lượng và chia lô sản xuất.",
    sort_order: 4,
    status: "active"
  },
  topics: [
    {
      id: "topic-4-1",
      lesson_id: "lesson-4",
      topic_code: "2.2",
      topic_name: "Chủ đề 2.2: Phí gia công và số lượng",
      description:
        "Từ vựng, hội thoại, ngữ pháp và bài tập đàm phán đơn giá, điều kiện bao gồm/không bao gồm thuế, tăng giảm số lượng và chia lô.",
      sort_order: 1
    }
  ],
  vocabularies: [
    { id: "vocab-031", chinese: "加工费", pinyin: "jiāgōngfèi", vietnamese_meaning: "Phí gia công", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-032", chinese: "单价", pinyin: "dānjià", vietnamese_meaning: "Đơn giá", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-033", chinese: "总价", pinyin: "zǒngjià", vietnamese_meaning: "Tổng giá", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-034", chinese: "含税", pinyin: "hánshuì", vietnamese_meaning: "Bao gồm thuế", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-035", chinese: "不含税", pinyin: "bù hánshuì", vietnamese_meaning: "Không gồm thuế", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-036", chinese: "数量", pinyin: "shùliàng", vietnamese_meaning: "Số lượng", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-037", chinese: "增加", pinyin: "zēngjiā", vietnamese_meaning: "Tăng", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-038", chinese: "减少", pinyin: "jiǎnshǎo", vietnamese_meaning: "Giảm", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-039", chinese: "分批", pinyin: "fēnpī", vietnamese_meaning: "Chia lô", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-040", chinese: "一批", pinyin: "yī pī", vietnamese_meaning: "Một lô", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-041", chinese: "报价", pinyin: "bàojià", vietnamese_meaning: "Báo giá", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-042", chinese: "协议", pinyin: "xiéyì", vietnamese_meaning: "Thỏa thuận", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-043", chinese: "合适", pinyin: "héshì", vietnamese_meaning: "Phù hợp", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-044", chinese: "太高", pinyin: "tài gāo", vietnamese_meaning: "Quá cao", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] },
    { id: "vocab-045", chinese: "商量", pinyin: "shāngliang", vietnamese_meaning: "Bàn bạc", note: "", audio_url: "", image_url: "", topic_codes: ["2.2"] }
  ],
  examples: [
    { id: "ex-031", vocabulary_id: "vocab-031", chinese_sentence: "加工费怎么算？", pinyin_sentence: "Jiāgōngfèi zěnme suàn?", vietnamese_translation: "Phí gia công tính như thế nào?", audio_url: "" },
    { id: "ex-032", vocabulary_id: "vocab-032", chinese_sentence: "单价是五块。", pinyin_sentence: "Dānjià shì wǔ kuài.", vietnamese_translation: "Đơn giá là 5 tệ.", audio_url: "" },
    { id: "ex-033", vocabulary_id: "vocab-033", chinese_sentence: "总价是五万块。", pinyin_sentence: "Zǒngjià shì wǔ wàn kuài.", vietnamese_translation: "Tổng giá là 50.000 tệ.", audio_url: "" },
    { id: "ex-034", vocabulary_id: "vocab-034", chinese_sentence: "这个价格含税吗？", pinyin_sentence: "Zhège jiàgé hánshuì ma?", vietnamese_translation: "Giá này đã bao gồm thuế chưa?", audio_url: "" },
    { id: "ex-035", vocabulary_id: "vocab-035", chinese_sentence: "不含税是五块。", pinyin_sentence: "Bù hánshuì shì wǔ kuài.", vietnamese_translation: "Không gồm thuế là 5 tệ.", audio_url: "" },
    { id: "ex-036", vocabulary_id: "vocab-036", chinese_sentence: "数量增加两千件。", pinyin_sentence: "Shùliàng zēngjiā liǎngqiān jiàn.", vietnamese_translation: "Số lượng tăng thêm 2.000 cái.", audio_url: "" },
    { id: "ex-037", vocabulary_id: "vocab-037", chinese_sentence: "数量增加了。", pinyin_sentence: "Shùliàng zēngjiā le.", vietnamese_translation: "Số lượng đã tăng lên rồi.", audio_url: "" },
    { id: "ex-038", vocabulary_id: "vocab-038", chinese_sentence: "数量减少了。", pinyin_sentence: "Shùliàng jiǎnshǎo le.", vietnamese_translation: "Số lượng đã giảm đi rồi.", audio_url: "" },
    { id: "ex-039", vocabulary_id: "vocab-039", chinese_sentence: "可以分批生产吗？", pinyin_sentence: "Kěyǐ fēnpī shēngchǎn ma?", vietnamese_translation: "Có thể sản xuất chia lô không?", audio_url: "" },
    { id: "ex-040", vocabulary_id: "vocab-040", chinese_sentence: "第一批五千件。", pinyin_sentence: "Dì yī pī wǔqiān jiàn.", vietnamese_translation: "Lô thứ nhất 5.000 cái.", audio_url: "" },
    { id: "ex-041", vocabulary_id: "vocab-041", chinese_sentence: "我们报价给您。", pinyin_sentence: "Wǒmen bàojià gěi nín.", vietnamese_translation: "Chúng tôi báo giá cho ngài.", audio_url: "" },
    { id: "ex-042", vocabulary_id: "vocab-042", chinese_sentence: "价格按协议走。", pinyin_sentence: "Jiàgé àn xiéyì zǒu.", vietnamese_translation: "Giá cả thực hiện theo thỏa thuận.", audio_url: "" },
    { id: "ex-043", vocabulary_id: "vocab-043", chinese_sentence: "这个价格合适。", pinyin_sentence: "Zhège jiàgé héshì.", vietnamese_translation: "Mức giá này phù hợp.", audio_url: "" },
    { id: "ex-044", vocabulary_id: "vocab-044", chinese_sentence: "单价太高了。", pinyin_sentence: "Dānjià tài gāo le.", vietnamese_translation: "Đơn giá quá cao rồi.", audio_url: "" },
    { id: "ex-045", vocabulary_id: "vocab-045", chinese_sentence: "价格可以商量。", pinyin_sentence: "Jiàgé kěyǐ shāngliang.", vietnamese_translation: "Giá cả có thể bàn bạc.", audio_url: "" }
  ],
  dialogues: [
    {
      id: "dlg-2-2",
      lesson_id: "lesson-4",
      topic_code: "2.2",
      title: "Đàm phán phí gia công, chiết khấu số lượng và chia lô",
      scenario_group: "Báo giá & Đàm phán",
      key_vocabulary_ids: ["vocab-031", "vocab-032", "vocab-034", "vocab-036", "vocab-033", "vocab-037", "vocab-045", "vocab-039", "vocab-040", "vocab-042"],
      lines: [
        { speaker: "Khách", chinese: "这批订单的加工费怎么算？", pinyin: "Zhè pī dìngdān de jiāgōngfèi zěnme suàn?", vietnamese: "Phí gia công lô đơn này tính thế nào?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "单价是每件五块，含税。数量是一万件，总价五万块。", pinyin: "Dānjià shì měi jiàn wǔ kuài, hánshuì. Shùliàng shì yí wàn jiàn, zǒngjià wǔ wàn kuài.", vietnamese: "Đơn giá 5 tệ/cái, đã gồm thuế. Số lượng 10.000 cái, tổng 50.000 tệ.", audio_url: "" },
        { speaker: "Khách", chinese: "这个价格有点高，能不能便宜一点？", pinyin: "Zhège jiàgé yǒudiǎn gāo, néng bù néng piányi yìdiǎn?", vietnamese: "Giá này hơi cao, có thể rẻ hơn chút không?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "如果数量增加到一万五千件，单价可以降到四块八。", pinyin: "Rúguǒ shùliàng zēngjiā dào yí wàn wǔqiān jiàn, dānjià kěyǐ jiàng dào sì kuài bā.", vietnamese: "Nếu số lượng tăng lên 15.000 cái, đơn giá có thể giảm xuống 4,8 tệ.", audio_url: "" },
        { speaker: "Khách", chinese: "好，我们商量一下。可以分批生产吗？", pinyin: "Hǎo, wǒmen shāngliang yíxià. Kěyǐ fēnpī shēngchǎn ma?", vietnamese: "Được, chúng tôi bàn lại. Có thể sản xuất chia lô không?", audio_url: "" },
        { speaker: "Nhà máy", chinese: "可以。第一批五千件，第二批一万件。", pinyin: "Kěyǐ. Dì yī pī wǔqiān jiàn, dì èr pī yí wàn jiàn.", vietnamese: "Được. Lô đầu 5.000 cái, lô hai 10.000 cái.", audio_url: "" },
        { speaker: "Khách", chinese: "好的，价格按协议走。", pinyin: "Hǎo de, jiàgé àn xiéyì zǒu.", vietnamese: "Được, giá theo thỏa thuận.", audio_url: "" }
      ]
    }
  ],
  grammar: [
    {
      id: "gram-2-2-1",
      topic_code: "2.2",
      pattern_chinese: "每 + 量词 + 名词",
      pattern_pinyin: "měi + liàngcí + míngcí",
      title: "Tính đơn vị (mỗi cái / mỗi tháng)",
      examples: [
        { chinese: "每件五块。", pinyin: "Měi jiàn wǔ kuài.", vietnamese: "Mỗi cái 5 tệ." },
        { chinese: "每月三万件。", pinyin: "Měi yuè sān wàn jiàn.", vietnamese: "Mỗi tháng 30.000 cái." }
      ]
    },
    {
      id: "gram-2-2-2",
      topic_code: "2.2",
      pattern_chinese: "有点 + 形容词",
      pattern_pinyin: "yǒudiǎn + xíngróngcí",
      title: "Diễn đạt mức độ hơi không vừa ý (hơi…)",
      examples: [
        { chinese: "价格有点高。", pinyin: "Jiàgé yǒudiǎn gāo.", vietnamese: "Giá hơi cao." },
        { chinese: "交期有点紧。", pinyin: "Jiāoqī yǒudiǎn jǐn.", vietnamese: "Thời gian giao hơi gấp." }
      ]
    },
    {
      id: "gram-2-2-3",
      topic_code: "2.2",
      pattern_chinese: "能不能……？ / 可以……吗？",
      pattern_pinyin: "néng bù néng……? / kěyǐ…… ma?",
      title: "Đề nghị thương lượng (có thể… không?)",
      examples: [
        { chinese: "能不能便宜一点？", pinyin: "Néng bù néng piányi yìdiǎn?", vietnamese: "Có thể rẻ hơn chút không?" },
        { chinese: "可以分批生产吗？", pinyin: "Kěyǐ fēnpī shēngchǎn ma?", vietnamese: "Có thể sản xuất chia lô không?" }
      ]
    },
    {
      id: "gram-2-2-4",
      topic_code: "2.2",
      pattern_chinese: "如果……，可以……",
      pattern_pinyin: "rúguǒ……, kěyǐ……",
      title: "Câu điều kiện đàm phán (nếu… thì có thể…)",
      examples: [
        { chinese: "如果数量增加，单价可以降低。", pinyin: "Rúguǒ shùliàng zēngjiā, dānjià kěyǐ jiàngdī.", vietnamese: "Nếu số lượng tăng, đơn giá có thể giảm." },
        { chinese: "如果交期紧，我们可以加班。", pinyin: "Rúguǒ jiāoqī jǐn, wǒmen kěyǐ jiābān.", vietnamese: "Nếu giao gấp, chúng tôi có thể tăng ca." }
      ]
    },
    {
      id: "gram-2-2-5",
      topic_code: "2.2",
      pattern_chinese: "降到 / 涨到 + 数量/价格",
      pattern_pinyin: "jiàng dào / zhǎng dào + shùliàng/jiàgé",
      title: "Giảm xuống mức / tăng lên mức",
      examples: [
        { chinese: "单价可以降到四块八。", pinyin: "Dānjià kěyǐ jiàng dào sì kuài bā.", vietnamese: "Đơn giá có thể giảm xuống 4,8 tệ." },
        { chinese: "数量增加到一万五千件。", pinyin: "Shùliàng zēngjiā dào yí wàn wǔqiān jiàn.", vietnamese: "Số lượng tăng lên 15.000 cái." }
      ]
    },
    {
      id: "gram-2-2-6",
      topic_code: "2.2",
      pattern_chinese: "按 + 名词 + 走",
      pattern_pinyin: "àn + míngcí + zǒu",
      title: "Thực hiện đúng theo văn bản / cam kết đã chốt",
      examples: [
        { chinese: "价格按协议走。", pinyin: "Jiàgé àn xiéyì zǒu.", vietnamese: "Giá theo thỏa thuận." },
        { chinese: "交期按合同走。", pinyin: "Jiāoqī àn hétóng zǒu.", vietnamese: "Thời gian giao theo hợp đồng." }
      ]
    },
    {
      id: "gram-2-2-7",
      topic_code: "2.2",
      pattern_chinese: "第 + 数字 + 量词",
      pattern_pinyin: "dì + shùzì + liàngcí",
      title: "Số thứ tự theo từng lô hàng",
      examples: [
        { chinese: "第一批五千件。", pinyin: "Dì yī pī wǔqiān jiàn.", vietnamese: "Lô thứ nhất 5.000 cái." },
        { chinese: "第二批一万件。", pinyin: "Dì èr pī yí wàn jiàn.", vietnamese: "Lô thứ hai 10.000 cái." }
      ]
    }
  ],
  exercises: [
    // 4.1. Điền từ vào chỗ trống
    { id: "exer-2-2-fill-1", topic_code: "2.2", exercise_type: "fill_blank", prompt_chinese: "加工费怎么________？", prompt_pinyin: "Jiāgōngfèi zěnme ________?", answer_chinese: "算", answer_pinyin: "suàn" },
    { id: "exer-2-2-fill-2", topic_code: "2.2", exercise_type: "fill_blank", prompt_chinese: "单价是每________五块。", prompt_pinyin: "Dānjià shì měi ________ wǔ kuài.", answer_chinese: "件", answer_pinyin: "jiàn" },
    { id: "exer-2-2-fill-3", topic_code: "2.2", exercise_type: "fill_blank", prompt_chinese: "这个价格有________高。", prompt_pinyin: "Zhège jiàgé yǒu ________ gāo.", answer_chinese: "点", answer_pinyin: "diǎn" },
    { id: "exer-2-2-fill-4", topic_code: "2.2", exercise_type: "fill_blank", prompt_chinese: "可以________生产吗？", prompt_pinyin: "Kěyǐ ________ shēngchǎn ma?", answer_chinese: "分批", answer_pinyin: "fēnpī" },
    { id: "exer-2-2-fill-5", topic_code: "2.2", exercise_type: "fill_blank", prompt_chinese: "价格按________走。", prompt_pinyin: "Jiàgé àn ________ zǒu.", answer_chinese: "协议", answer_pinyin: "xiéyì" },

    // 4.2. Sắp xếp câu
    { id: "exer-2-2-order-1", topic_code: "2.2", exercise_type: "sentence_order", tokens: [{ chinese: "怎么", pinyin: "zěnme" }, { chinese: "加工费", pinyin: "Jiāgōngfèi" }, { chinese: "算", pinyin: "suàn" }, { chinese: "？", pinyin: "" }], answer_chinese: "加工费怎么算？", answer_pinyin: "Jiāgōngfèi zěnme suàn?" },
    { id: "exer-2-2-order-2", topic_code: "2.2", exercise_type: "sentence_order", tokens: [{ chinese: "有点", pinyin: "yǒudiǎn" }, { chinese: "价格", pinyin: "jiàgé" }, { chinese: "高", pinyin: "gāo" }, { chinese: "这个", pinyin: "Zhège" }], answer_chinese: "这个价格有点高。", answer_pinyin: "Zhège jiàgé yǒudiǎn gāo." },
    { id: "exer-2-2-order-3", topic_code: "2.2", exercise_type: "sentence_order", tokens: [{ chinese: "便宜", pinyin: "piányi" }, { chinese: "能不能", pinyin: "Néng bù néng" }, { chinese: "一点", pinyin: "yìdiǎn" }, { chinese: "？", pinyin: "" }], answer_chinese: "能不能便宜一点？", answer_pinyin: "Néng bù néng piányi yìdiǎn?" },
    { id: "exer-2-2-order-4", topic_code: "2.2", exercise_type: "sentence_order", tokens: [{ chinese: "分批", pinyin: "fēnpī" }, { chinese: "可以", pinyin: "Kěyǐ" }, { chinese: "生产", pinyin: "shēngchǎn" }, { chinese: "吗", pinyin: "ma" }, { chinese: "？", pinyin: "" }], answer_chinese: "可以分批生产吗？", answer_pinyin: "Kěyǐ fēnpī shēngchǎn ma?" },
    { id: "exer-2-2-order-5", topic_code: "2.2", exercise_type: "sentence_order", tokens: [{ chinese: "协议", pinyin: "xiéyì" }, { chinese: "按", pinyin: "àn" }, { chinese: "价格", pinyin: "Jiàgé" }, { chinese: "走", pinyin: "zǒu" }], answer_chinese: "价格按协议走。", answer_pinyin: "Jiàgé àn xiéyì zǒu." },

    // 4.3. Dịch Việt -> Trung
    { id: "exer-2-2-trans-1", topic_code: "2.2", exercise_type: "translate_vi_zh", vietnamese_prompt: "Phí gia công lô này tính thế nào?", answer_chinese: "这批的加工费怎么算？", answer_pinyin: "Zhè pī de jiāgōngfèi zěnme suàn?" },
    { id: "exer-2-2-trans-2", topic_code: "2.2", exercise_type: "translate_vi_zh", vietnamese_prompt: "Đơn giá 5 tệ/cái, đã gồm thuế.", answer_chinese: "单价是每件五块，含税。", answer_pinyin: "Dānjià shì měi jiàn wǔ kuài, hánshuì." },
    { id: "exer-2-2-trans-3", topic_code: "2.2", exercise_type: "translate_vi_zh", vietnamese_prompt: "Giá hơi cao, có thể rẻ hơn không?", answer_chinese: "价格有点高，能不能便宜一点？", answer_pinyin: "Jiàgé yǒudiǎn gāo, néng bù néng piányi yìdiǎn?" },
    { id: "exer-2-2-trans-4", topic_code: "2.2", exercise_type: "translate_vi_zh", vietnamese_prompt: "Nếu số lượng tăng, đơn giá có thể giảm.", answer_chinese: "如果数量增加，单价可以降低。", answer_pinyin: "Rúguǒ shùliàng zēngjiā, dānjià kěyǐ jiàngdī." },
    { id: "exer-2-2-trans-5", topic_code: "2.2", exercise_type: "translate_vi_zh", vietnamese_prompt: "Có thể chia lô sản xuất không?", answer_chinese: "可以分批生产吗？", answer_pinyin: "Kěyǐ fēnpī shēngchǎn ma?" },

    // 4.4. Trả lời câu hỏi
    { id: "exer-2-2-qa-1", topic_code: "2.2", exercise_type: "qa", question_chinese: "单价是多少？", question_pinyin: "Dānjià shì duōshǎo?", answer_chinese: "单价是每件五块。", answer_pinyin: "Dānjià shì měi jiàn wǔ kuài." },
    { id: "exer-2-2-qa-2", topic_code: "2.2", exercise_type: "qa", question_chinese: "总价是多少？", question_pinyin: "Zǒngjià shì duōshǎo?", answer_chinese: "总价五万块。", answer_pinyin: "Zǒngjià wǔ wàn kuài." },
    { id: "exer-2-2-qa-3", topic_code: "2.2", exercise_type: "qa", question_chinese: "价格含税吗？", question_pinyin: "Jiàgé hánshuì ma?", answer_chinese: "含税。", answer_pinyin: "Hánshuì." },
    { id: "exer-2-2-qa-4", topic_code: "2.2", exercise_type: "qa", question_chinese: "可以分批生产吗？", question_pinyin: "Kěyǐ fēnpī shēngchǎn ma?", answer_chinese: "可以。第一批五千件，第二批一万件。", answer_pinyin: "Kěyǐ. Dì yī pī wǔqiān jiàn, dì èr pī yí wàn jiàn." },
    { id: "exer-2-2-qa-5", topic_code: "2.2", exercise_type: "qa", question_chinese: "价格按什么走？", question_pinyin: "Jiàgé àn shénme zǒu?", answer_chinese: "按协议走。", answer_pinyin: "Àn xiéyì zǒu." },

    // 4.5. Bài tập nói
    {
      id: "exer-2-2-speak-1",
      topic_code: "2.2",
      exercise_type: "speaking",
      instruction_vietnamese: "Thương lượng phí gia công trong 6 câu: báo giá, chê cao, xin giảm, đề xuất tăng số lượng, xác nhận giá cuối.",
      required_keywords: [
        { chinese: "加工费", pinyin: "jiāgōngfèi" },
        { chinese: "单价", pinyin: "dānjià" },
        { chinese: "含税", pinyin: "hánshuì" },
        { chinese: "数量", pinyin: "shùliàng" },
        { chinese: "增加", pinyin: "zēngjiā" },
        { chinese: "协议", pinyin: "xiéyì" }
      ]
    }
  ]
});