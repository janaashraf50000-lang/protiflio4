// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => { // بيدور علي كل الروابط الي بتبدا ب # وبيعمل
//  عليهم لوب واحدة واحدة كل مرة الرابط الحالي بيتحط في متغير اسمه anchor
    anchor.addEventListener('click', function (e) {    // بيحط دالة علي الرابط دا تحديدا ب
    // يقوله لو حد ضغط عليك شغل الدالة الي جوا
        e.preventDefault();        //   بيمنع انه ينط فجاةللمكان الي بيشاور عليه
        document.querySelector(this.getAttribute('href')).scrollIntoView({   //يعني كل رابط من الرابط الي 
           // بتبدا# الموجودةهيشتغل بنفس الط
           // ريقة لكن كل واحد هيوديك لمكان الاجابات
            behavior: 'smooth'            //بيقول للمتصفح ازاي يتحرك يتحرك بالتدريج
        });
    });
});
    //form
const contactForm = document.querySelector('.contact-form');         // بيدور في الصفحةعلي عنصر اسمه contactform 
// وبيحطة في متغير من نفس الاسم بيعمل كدا عشان يتعامل مع الفورم بدا ميطلع يدور من الاول
if (contactForm) {             // بتتاكد ان contact form الفورم موجودة فعلا
    contactForm.addEventListener('submit', function (e) {       // لو الفورم مش موجودة هيعمل ايرور في الكونسل
        e.preventDefault();

        alert('congratulations');     //هنا لو لقي الفورم موجودة فعلا جهزهاوبعدين لما تدوس submit هتظهر رسالة cong

        this.reset();    // بيقول للفورم بعد لما تخلص كل حاجة في 
        // الفورم تمسح كل حاجة عشان لو المستخدم عايز يعمل رسالة تانية
    });
}
  //تاثير حركي علي كروت العملاء لما الماوس يدوس عليهم
const cards = document.querySelectorAll('.client-card');   //بيدور في الصفة كلها علي عنصر اسمه 
//clientcard وبيحطه في متغير اسمه card عشان يديني احساس ان الكرت بيتحرك معايا
cards.forEach(card => {          //بيعمل لوب في كل كارت وبيحطه في ممتغير اسمه card
    card.addEventListener('mouseenter', () => {         //بيقوله لوالماوس دا جه علي الكارت يتغير 
        card.style.transform = 'translateY(-10px)';       // هنا بنقوله غير الشكل اول لما الماوس يلمسه
        card.style.transition = '0.3s';     // المدة الزمنية الي عايز الحركة فيها تتحرك بسرعة
    });
    card.addEventListener('mouseleave', () => {     // بيقولة لو الماوس طلع بره يرجع كل حاجة لطبيعتها
        card.style.transform = 'translateY(0)';   // هنا بيقوله يرجع كل حاجة علي طبيعتها
    });
});


console.log("congratulations");      // بيطبع كلمة cong في الكونسل عشان يتاكد ان الملف بتاعك مفيهوش اخطاء 