window.LESSON_MODULES = window.LESSON_MODULES || [];

window.AppData = (function () {
  function normalizeModules(modules) {
    const db = {
      lessons: [],
      topics: [],
      vocabularies: [],
      topicVocabularies: [],
      examples: [],
      dialogues: [],
      grammar: [],
      exercises: []
    };

    const sortedModules = [...(modules || [])].sort(
      (a, b) => (a.lesson?.sort_order || 999) - (b.lesson?.sort_order || 999)
    );

    const vocabByChinese = new Map();
    const topicByCode = new Map();

    sortedModules.forEach((mod) => {
      if (!mod || !mod.lesson) return;
      db.lessons.push({ ...mod.lesson, module_file: mod.module_file || "" });

      (mod.topics || []).forEach((t) => {
        db.topics.push({ ...t });
        topicByCode.set(t.topic_code, t);
      });

      (mod.vocabularies || []).forEach((v) => {
        const key = (v.chinese || "").trim();
        if (!key) return;
        let existing = vocabByChinese.get(key);
        if (!existing) {
          existing = {
            id: v.id,
            chinese: key,
            pinyin: v.pinyin || "",
            vietnamese_meaning: v.vietnamese_meaning || "",
            note: v.note || "",
            audio_url: v.audio_url || "",
            image_url: v.image_url || ""
          };
          vocabByChinese.set(key, existing);
          db.vocabularies.push(existing);
        }

        (v.topic_codes || []).forEach((code, idx) => {
          const topic = topicByCode.get(code);
          if (topic) {
            const existsLink = db.topicVocabularies.some(
              (tv) => tv.topic_id === topic.id && tv.vocabulary_id === existing.id
            );
            if (!existsLink) {
              db.topicVocabularies.push({
                id: `tv-${topic.id}-${existing.id}`,
                topic_id: topic.id,
                vocabulary_id: existing.id,
                sort_order: idx + 1
              });
            }
          }
        });
      });

      (mod.examples || []).forEach((ex) => {
        const mappedVocab =
          db.vocabularies.find((v) => v.id === ex.vocabulary_id) ||
          (ex.vocabulary_chinese ? vocabByChinese.get(ex.vocabulary_chinese.trim()) : null);
        if (mappedVocab) {
          db.examples.push({
            ...ex,
            vocabulary_id: mappedVocab.id
          });
        }
      });

      (mod.dialogues || []).forEach((d) => db.dialogues.push({ ...d }));
      (mod.grammar || []).forEach((g) => db.grammar.push({ ...g }));
      (mod.exercises || []).forEach((e) => db.exercises.push({ ...e }));
    });

    return db;
  }

  function loadAllLessonScripts(callback) {
    const files = window.LESSON_FILES || [];
    if (files.length === 0) {
      if (typeof callback === "function") callback();
      return;
    }

    let settledCount = 0;
    files.forEach((src) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = false;
      script.onload = () => {
        settledCount++;
        if (settledCount === files.length && typeof callback === "function") callback();
      };
      script.onerror = () => {
        // Bỏ qua an toàn nếu file lesson-XX.js chưa được tạo trong thư mục data/
        settledCount++;
        if (settledCount === files.length && typeof callback === "function") callback();
      };
      document.body.appendChild(script);
    });
  }

  return {
    init(onReady) {
      loadAllLessonScripts(() => {
        const db = normalizeModules(window.LESSON_MODULES || []);
        if (typeof onReady === "function") onReady(db);
      });
    },
    getModules() {
      return window.LESSON_MODULES || [];
    },
    getManifestFiles() {
      return window.LESSON_FILES || [];
    }
  };
})();