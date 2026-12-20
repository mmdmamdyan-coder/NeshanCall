const form = document.querySelector("#search-form");
const input = document.querySelector("#phone-number");
const result = document.querySelector("#result");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

// Sample records are intentionally limited to fictional/public business examples.
const sampleDirectory = {
  "02112345678": {
    name: "نمونه خدمات پشتیبانی",
    category: "خدمات عمومی",
    description: "این یک رکورد آزمایشی برای نمایش ظاهر نتایج است."
  },
  "02187654321": {
    name: "نمونه فروشگاه",
    category: "فروشگاه",
    description: "این اطلاعات ساختگی است و به کسب‌وکار واقعی تعلق ندارد."
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const phone = input.value.replace(/[\s-]/g, "");

  if (!/^\+?[0-9۰-۹]{7,15}$/.test(phone)) {
    showResult("شماره معتبر نیست", "لطفاً شماره‌ای با ۷ تا ۱۵ رقم وارد کنید.");
    return;
  }

  const normalized = phone.replace(/[۰-۹]/g, digit =>
    String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
  );
  const record = sampleDirectory[normalized];

  if (record) {
    showResult(record.name, record.description, record.category);
  } else {
    showResult("اطلاعاتی در نسخه نمایشی پیدا نشد", "این سایت هنوز به پایگاه داده واقعی متصل نیست؛ پیدا نشدن نتیجه به معنی ناشناس یا نامطمئن بودن تماس‌گیرنده نیست.");
  }
});

function showResult(title, description, category = "نتیجه نمونه") {
  result.innerHTML = "";
  const heading = document.createElement("strong");
  const paragraph = document.createElement("p");
  const tag = document.createElement("span");
  heading.textContent = title;
  paragraph.textContent = description;
  tag.className = "tag";
  tag.textContent = category + " · داده آزمایشی";
  result.append(heading, paragraph, tag);
  result.hidden = false;
}