import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [showArabic, setShowArabic] = useState(false);

  return (
    
    <div>
        <div className="background"></div>

      <div className='title'>butterflies</div>

       <div >
    It's spring, the sun is shining, and butterflies are out. Butterflies can be the most striking creatures in the world—colorful, harmless, flitting from plant to plant, bringing life and beauty to the natural spectacle around them. But how exactly did butterflies come to be, and is their record as incomplete as current statistics suggest? Read on to find the answers to these growing questions! What is a butterfly? They are insects belonging to the specialized class of winged insects, which also includes the less popular (and less well-recognized) group. They have four large, brightly colored wings and a long, tubular proboscis, which they use to collect nectar, making photography impossible. Like all creatures, their bodies have three parts: the head, abdomen, and thorax. Butterfly classification: There are six families of butterflies. The largest is Nymphalidae, followed by Lycaenidae, Papillionidae, Pieridae, Riodinidae, and the intriguing Hesperiidae. Some institutions and organizations do not recognize Hesperiidae butterflies, also known as captains, as a true family. Across these six, there are more than 17,500 species of butterflies in the world today.
    </div>
    <hr />
      <button onClick={() => setShowArabic(!showArabic)}>translate ترجم </button>
      {showArabic && (
  
  <div className="arabic-content">
    <p><div >       
       <div className='title'>الفرشات</div>
  
 إنه الربيع ، والشمس مشرقة والفراشات في الخارج. 

يمكن أن تكون الفراشات أكثر الكائنات التي يتمتع بها العالم - ملونة ، غير ضارة ، تطفو من نبات إلى آخر ، تجلب الحياة والجمال إلى المناظر الطبيعية من حولها. ولكن كيف أصبحت الفراشات بالضبط وهل أعدادها تتناقص حقًا كما تشير الإحصائيات الحالية؟ تابع القراءة للإجابة على هذه الأسئلة والمزيد! 

ما هي الفراشة؟
الفراشات هي حشرات من رتبة حرشفية الأجنحة ، والتي تشمل أيضًا العثة أصدقائها الأقل حيوية (والأقل تقديرًا). تحتوي الفراشات البالغة على أربعة أجنحة كبيرة ذات ألوان زاهية ، وخرطوم طويل أنبوبي ، تستخدمه في امتصاص الرحيق من الأزهار. مثل كل الحشرات ، تحتوي الفراشات على ثلاثة أجزاء في أجسامها: الرأس والبطن والصدر. 

تصنيف الفراشة
هناك ست عائلات من الفراشات. أكبر فصيلة هي nymphalidae ، تليها lycaenidae papilionidae ، pieridae ، riodinidae وفصيلة hesperiidae المثيرة للجدل. لا تعترف بعض المؤسسات والمنظمات بفراشات Hesperiidae ، والمعروفة أيضًا باسم الربان ، على أنها تنتمي إلى عائلة فراشة حقيقية. 

عبر هذه العائلات الست ، يوجد أكثر من 17,500 نوع من الفراشات في العالم اليوم.  
</div></p>
  </div>
)}
    </div>
  )
}

export default App
