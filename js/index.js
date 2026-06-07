let container = document.getElementById("container")
console.log(container);
let navbar = document.getElementById("navbar")
console.log(navbar);
let navLinks = document.querySelector(".navbar__links")
console.log(navLinks);
let linksLink = document.querySelectorAll(".navbar__links--link")
console.log(linksLink);
let navIcons = document.getElementById("navbar__icons")
console.log(navIcons);
let navbarLogo = document.getElementById("header__logo")
console.log(navbarLogo);
let logoTitle = document.getElementById("header__logo--title")
console.log(logoTitle);


// container style
container.style.width = "100%"
container.style.maxWidth = "1540px"
container.style.margin = "0 auto"

// navbar style
navbar.style.width = "100%"
navbar.style.height = "79px"
navbar.style.padding = "32px 180px"
navbar.style.backgroundColor = "#D3CBC5"
navbar.style.display = "flex"
navbar.style.alignItems = "center"
navbar.style.justifyContent = "space-between"
navbar.style.position = "fixed"
navbarLogo.style.display = "flex"
navbarLogo.style.alignItems = "center"
logoTitle.style.fontSize = "16px"
logoTitle.style.fontWeight = "400"

// navLinks style
navLinks.style.display = "flex"
navLinks.style.alignItems = "center"
navLinks.style.gap = "50px"

// linksLink style
linksLink.forEach(link => {
  link.style.fontSize = "16px"
  link.style.fontWeight = "300"
  link.style.color = "#1B1A1A"
})

navIcons.style.display = "flex"
navIcons.style.gap = "20px"

let hero = document.getElementById("hero")
console.log(hero);
let title = document.getElementById("hero__text--title")
console.log(title);
let h1 = document.getElementById("hero__text--title")
console.log(h1);
let btn = document.getElementsByClassName("hero__text--btn")
console.log(btn);
let heroText = document.getElementById("hero__text")
console.log(heroText);
let button = document.getElementById("hero__text--btn")
console.log(button);
let old = document.getElementById("old")
console.log(old);

hero.style.backgroundImage = "url('images/background.png')";
hero.style.backgroundSize = "cover";
hero.style.backgroundPosition = "center";
hero.style.backgroundAttachment = "fixed";
hero.style.height = "828px"
hero.style.display = "flex"
hero.style.alignItems = "center"
hero.style.paddingLeft = "200px"

heroText.style.borderTop = "solid 2px black"
heroText.style.borderLeft = "solid 2px black"
heroText.style.padding = "10px 10px"

title.style.width = "361px"
title.style.fontSize = "50px"
title.style.fontWeight = "600"

old.style.display = "flex"
old.style.alignItems ="center"
old.style.gap ="10px"
old.style.marginBottom = "10px"

button.style.padding = "9px 25px"
button.style.backgroundColor = "black"
button.style.color = "#fff"

let shop = document.getElementById("shop")
console.log(shop);
let shopBox = document.querySelectorAll(".shop__box")
console.log(shopBox);
let shopH2 = document.querySelectorAll(".shop__box--title")
console.log(shopH2);
let shopBtn = document.querySelectorAll(".shop__box--btn")
console.log(shopBtn);
let shopImg = document.getElementById("shop__img")
console.log(shopImg);
let angle = document.querySelectorAll(".angle")
console.log(angle);

shop.style.display = "flex"
shop.style.justifyContent = "center"
shop.style.gap = "30px"
shop.style.paddingTop = "94px"
shopBox.forEach(box => {
  box.style.backgroundColor = "#E5E6E6"
  box.style.width = "350px"
  box.style.height = "449px"
  box.style.padding = "50px 31px"
})

shopH2.forEach(h2 =>{
  h2.style.width = "215px"
  h2.style.marginBottom = "16px"
})

shopBtn.forEach(btn => {
  btn.style.padding = "8px 30px"
  btn.style.fontWeight = "900"
  btn.style.marginBottom = "17px"
})

shopImg.style.paddingRight = "20px"

angle.forEach(item => {
  item.style.display = "flex"
  item.style.alignItems = "center"
  item.style.justifyContent = "center"
  item.style.fontSize = "30px"
})

let best = document.getElementById("best")
console.log(best);
let bestStrong = document.getElementById("best__strong")
console.log(bestStrong);
let bestText = document.getElementById("best__text")
console.log(bestText);
let bestTitle = document.getElementById("best__text--title")
console.log(bestTitle);
let bestLinks = document.getElementById("best__links")
console.log(bestLinks);
let bestBtn = document.getElementById("best__links--btn")
console.log(bestBtn);
let bestLink = document.querySelectorAll(".best__links--link")
console.log(bestLink);

best.style.padding = "80px 200px"
bestStrong.style.color = "#9A6437"
bestText.style.display = "flex"
bestText.style.justifyContent = "space-between"
bestLinks.style.display = "flex"
bestLinks.style.alignItems = "center"
bestLinks.style.gap = "30px"
bestBtn.style.padding = "5px 18px"
bestBtn.style.color = "#fff"
bestBtn.style.backgroundColor = "black"

bestLink.forEach(link => {
  link.style.color = "black"
})

let never = document.getElementById("new")
console.log(never);
let newBox = document.querySelectorAll(".new__box")
console.log(newBox);
let newIcons = document.querySelectorAll(".new__box--icons")
console.log(newIcons);
let newStrong = document.getElementById("new__box--strong")
console.log(newStrong);
let newText = document.querySelectorAll("#new__box--text")
console.log(newText);
let newDel = document.getElementById("box__text--del")
console.log(newDel);

never.style.padding = "0px 200px"
never.style.display = "flex"
never.style.justifyContent = "center"
never.style.gap = "30px"
never.style.flexWrap = "wrap"

newBox.forEach(box => {
  box.style.width = "255px"
  box.style.height = "274px"
  box.style.backgroundColor = "#F7F7F7"
  box.style.textAlign = "center"
  box.style.alignItems = "center"
  box.style.padding = "25px 0px"
})

newIcons.forEach(icon => {
  icon.style.backgroundColor = "black"
  icon.style.color = "#fff"
  icon.style.padding = "6px 10px"
  icon.style.gap = "10px"
})

newText.forEach(text => {
  text.style.display = "flex"
text.style.alignItems = "center"
text.style.justifyContent = "space-between"
})

let words = document.getElementById("words")
console.log(words);
let wordsText = document.getElementById("words__text")
console.log(wordsText);
let wordsH4 = document.getElementById("words__text--h4")
console.log(wordsH4);
let wordsH1 = document.getElementById("words__text--h1")
console.log(wordsH1);
let wordsBox = document.getElementById("words__box")
console.log(wordsBox);
let wordsCard = document.querySelectorAll(".words__box--card")
console.log(wordsCard);
let wordsImg = document.querySelectorAll("words__img")
console.log(wordsImg);
let wordsSubtitle = document.querySelectorAll(".words__box--subtitle")
console.log(wordsSubtitle);
let line = document.querySelectorAll("#line")

words.style.backgroundImage = "url('/images/Rectangle 16.png')";
wordsText.style.textAlign = "center"
wordsText.style.marginBottom = "100px"
wordsBox.style.display = "flex"
wordsBox.style.justifyContent = "center"
wordsBox.style.gap = "30px"
words.style.marginTop = "80px"
words.style.padding = "73px 0px"
wordsH4.style.color = "#fff"
wordsH4.style.marginBottom = "21px"
wordsH1.style.color = "#fff"
wordsCard.forEach(card => {
  card.style.backgroundColor = "#fff"
  card.style.padding = "9px 21px"
  card.style.width = "255px"
  card.style.height = "320px"
  
})
wordsSubtitle.forEach(subtitle => {
  subtitle.style.width = "212px"
})

line.forEach(li => {
  li.style.width = "222px"
  li.style.height = "2px"
  li.style.backgroundColor = "black"
})

let free = document.getElementById("free")
let freeCard = document.querySelectorAll(".free__card")
let cardText = document.querySelectorAll(".card__text--title")
let cardLine = document.querySelectorAll(".free__card--line")

free.style.marginTop = "100px"
free.style.backgroundColor = "black"
free.style.display = "flex"
free.style.justifyContent = "space-between"
free.style.padding = "51px 61px"

freeCard.forEach(card => {
  card.style.display = "flex"
  card.style.gap = "10px"
})

cardText.forEach(text => {
text.style.color = "#fff"
})

cardLine.forEach(line => {
  line.style.width = "2px"
  line.style.height = "60px"
  line.style.backgroundColor = "#fff"
})

let read = document.getElementById("read")
let readText = document.getElementById("read__text")
let readH4 = document.getElementById("read__text--h4")
let readH1 = document.getElementById("read__text--h1")
let readBox = document.getElementById("read__box")
let readMain = document.querySelectorAll("#read__box--text")
let day = document.querySelectorAll("#day")
let text = document.querySelectorAll("#text")
let readIcons = document.querySelectorAll("#read__text--icons")
let readTitle = document.querySelectorAll("#read__box--title")
let readBtn = document.querySelectorAll("#read__box--btn")

read.style.padding = "100px 50px"
readText.style.textAlign = "center"
readText.style.marginBottom = "50px"
readH4.style.marginBottom = "21px"
readH4.style.color = "#9A6437"
readBox.style.display = "flex"
readBox.style.justifyContent = "center"
readBox.style.gap = "30px"
day.forEach(d => {
  d.style.width = "42px"
  d.style.height = "46px"
  d.style.backgroundColor = "#fff"
  d.style.boxShadow = "0 0 5px gray"
  d.style.borderBottom = "5px solid #9A6437"
  d.style.marginLeft = "20px"
   d.style.marginTop = "-50px"
})

readMain.forEach(main => {
  main.style.border = "2px solid #ACACAC"
})

readTitle.forEach(title => {
  title.style.width = "291px"
})

text.forEach(t => {
  t.style.display = "flex"
  t.style.paddingTop = "15px"
  t.style.justifyContent = "space-between"
  t.style.marginBottom = "5px"
})

readTitle.forEach(title => {
  title.style.marginBottom = "5px"
})

readBtn.forEach(btn => {
  btn.style.padding = "8px 25px"
  btn.style.backgroundColor = "#fff"
  btn.style.marginBottom = "10px"
})

let footerTop = document.getElementById("footer__top")
let footerSubtitle = document.getElementById("join__text--subtitle")
let footerText = document.getElementById("join__text")
let footerH11 = document.getElementById("join__text--h1")
let input = document.getElementById("input")
let inputEmail = document.getElementById("input__email")
let second = document.getElementById("second")
let footerBtn = document.getElementById("footer__btn")
let footerBottom = document.getElementById("footer__bottom")
let footerSub = document.getElementById("footer__subtitle")
let footerIcons = document.getElementById("footer__bottom--icons")

footerTop.style.backgroundColor = "#DDD7D1"
footerTop.style.paddingTop = "20px"
footerSubtitle.style.width = "406px"
footerSubtitle.style.marginBottom = "20px"
footerSubtitle.style.color = "#5E5E5E"
footerText.style.textAlign = "center"
footerTop.style.display = "flex"
footerTop.style.flexDirection = "column"
footerTop.style.alignItems = "center"
footerTop.style.borderTopLeftRadius = "100px"
footerTop.style.borderTopRightRadius = "100px"
footerH11.style.marginBottom = "20px"
input.style.width = "275px"
input.style.height = "37px"
input.style.border = "2px solid #5A5A5A"
second.style.display = "flex"
second.style.gap = "30px"
inputEmail.style.backgroundColor = "#DDD7D1"
inputEmail.style.border = "none"
footerBtn.style.padding = "8px 45px"
footerBtn.style.backgroundColor = "#DDD7D1"
second.style.marginBottom = "20px"
footerBottom.style.display = "flex"
footerBottom.style.paddingTop = "20px"
footerBottom.style.paddingBottom = "20px"
footerBottom.style.justifyContent = "space-around"
footerSub.style.color = "#424242"
footerIcons.style.color = "#424242"
footerIcons.style.display = "flex"
footerIcons.style.gap = "20px"
