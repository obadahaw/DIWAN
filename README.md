# ديوان

منصة ألعاب جماعية بالعربي: لبيب، خلية الحروف، بنت ولد، مين البرّاني؟، قدّر السعر، ودرب القوافل.

## 🎮 [العب هلأ](https://obadahaw.github.io/DIWAN/)

https://obadahaw.github.io/DIWAN/

### رابط كل لعبة
- [لبيب](https://obadahaw.github.io/DIWAN/labib)
- [خلية الحروف](https://obadahaw.github.io/DIWAN/huroof)
- [بنت ولد](https://obadahaw.github.io/DIWAN/bint-walad)
- [مين البرّاني؟](https://obadahaw.github.io/DIWAN/barrani)
- [قدّر السعر](https://obadahaw.github.io/DIWAN/qaddir)
- [درب القوافل](https://obadahaw.github.io/DIWAN/darb)

## التشغيل على جهازك
لازم تنفتح من سيرفر محلي (مش بدبل كليك)، عشان الصور والأصوات والمجسّمات تنحمّل:

```bash
python3 -m http.server 8080
# أو: npx serve .
```

وبعدها افتح http://localhost:8080

## الملفات
- `index.html`: هيكل الصفحات (HTML)، وبيحمّل ملفات الـ CSS والـ JS بالترتيب.
- `css/`: التنسيقات، ملف لكل قسم (`base`، `home`، `labib`، `huroof`، `darb`…). الترتيب بـ `index.html` مهم.
- `js/core/`: الأساسيات المشتركة: التخزين، الإعدادات، التنقّل بين الشاشات، الأصوات، صوت لبيب، والشخصيات.
- `js/games/<اللعبة>/`: كود كل لعبة لحالها (`labib`، `huroof`، `bint-walad`، `barrani`، `qaddir`، `darb`).
- `js/games/darb/stages/`: مراحل درب القوافل، ملف لكل مرحلة.
- `js/boot.js`: تشغيل المنصة.
- `assets/img/`: شخصيات لبيب (`lb-*`) والنحلات (`qb-*`، `hb-*`، `kb-*`).
- `assets/vo/`: جمل لبيب الصوتية (اختيارية، مطفية افتراضياً).
- `labib/`، `huroof/`… : روابط الألعاب المباشرة.
