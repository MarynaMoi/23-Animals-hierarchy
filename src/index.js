"use strict";
class Animals {
  constructor(nameAnimal, age, weight, limbAmount) {
    this.age = age;
    this.nameAnimal = nameAnimal;
    this.weight = weight;
    this.limbAmount = limbAmount;
  }

  static maxAge = 300;
  static maxWeight = 175000;
  static isAnimals(obj) {
    return obj instanceof Animals;
  }

  move() {
    console.log(`${this.nameAnimal} рухається на ${this.limbAmount} ногах`);
  }
  say() {
    console.log(`${this.nameAnimal} говорить`);
  }
  eat() {
    console.log(`${this.nameAnimal} їсть`);
  }
}
class Birds extends Animals {
  constructor(age, nameAnimal, weight, limbAmount = 4) {
    super(age, nameAnimal, weight, limbAmount);
  }
  static isBirds(obj) {
    return obj instanceof Birds;
  }
  static maxAge = 100;
  static maxWeight = 150;

  // s= age; //чому так не можна
  // console.log(s);

  move() {
    console.log(`${this.nameAnimal} літає в небі або ходить по землі`);
  }

  say(sound = "Чірік") {
    //чому тут не потрібно об'являти змінну
    console.log(
      `Спосіб спілкування птахів — це звуки: спів, щебетання, 
      крики, свист, курлитання, ухання та кукурікання. 
      Наприклад, ${this.nameAnimal} каже: ${sound}`
    );
  }

  eat() {
    console.log(`${this.nameAnimal} харчується насінням, комахами та ягодами`);
  }
}
class Fish extends Animals {
  constructor(nameAnimal, age, weight, limbAmount = 7) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static isFish(obj) {
    return obj instanceof Fish;
  }
  static maxAge = 300;
  static maxWeight = 30000;

  move() {
    console.log(`${this.nameAnimal} плаває в воді`);
  }

  say() {
    console.log(
      `${this.nameAnimal} спілкується за допомогою звуків,
       які створює за допомогою плавального міхура, 
       м'язів, зубів або плавців`
    );
  }

  eat() {
    console.log(
      `${this.nameAnimal} їсть рослинну, тваринну, комбіновану та штучну їжу`
    );
  }
}
class Mammals extends Animals {
  constructor(nameAnimal, age, weight, limbAmount = 4) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 200;
  static maxWeight = 175000;
  static isMammals(obj) {
    return obj instanceof Mammals;
  }
}
class Predators extends Mammals {
  constructor(nameAnimal, age, weight, limbAmount = 4) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 150;
  static maxWeight = 300;
  static isPredators(obj) {
    return obj instanceof Predators;
  }
}
class Whales extends Mammals {
  constructor(nameAnimal, age, weight, limbAmount = 2) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 200;
  static maxWeight = 175000;
  static isWhales(obj) {
    return obj instanceof Whales;
  }
}
class Primates extends Mammals {
  constructor(nameAnimal, age, weight, limbAmount = 2) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 150;
  static maxWeight = 300;
  static isPrimates(obj) {
    return obj instanceof Primates;
  }
}

class Human extends Primates {
  constructor(nameAnimal, age, weight, limbAmount = 2) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 150;
  static maxWeight = 300;
  static isHuman(obj) {
    return obj instanceof Human;
  }

  move() {
    console.log(`${this.nameAnimal} ходить прямо.`);
  }

  say(sound = "Привіт") {
    console.log(
      `${this.nameAnimal} є людиною, що здатна до членороздільного мовлення.
      ${this.nameAnimal} каже тобі  "${sound}"`
    );
  }

  eat() {
    console.log(
      `${this.nameAnimal} їсть рослинну та тваринну їжу і важить ${this.weight}кг`
    );
  }
}

class Dolphin extends Whales {
  constructor(nameAnimal, age, weight, limbAmount = 2) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 90;
  static maxWeight = 7200;
  static isDolphin(obj) {
    return obj instanceof Dolphin;
  }

  move() {
    console.log(`${this.nameAnimal} плаває в воді`);
  }

  say() {
    console.log(
      `${this.nameAnimal} "говорить" за допомогою складної системи звуків 
      (свисту, клацання, вереску) та мови тіла `
    );
  }

  eat() {
    console.log(
      `${this.nameAnimal} їсть рибу, кальмарів та іншу морську здобич 
      і може досягати ${Dolphin.maxWeight}кг`
    );
  }
}

class Dog extends Predators {
  constructor(nameAnimal, age, weight, limbAmount = 4) {
    super(nameAnimal, age, weight, limbAmount);
  }
  static maxAge = 30;
  static maxWeight = 111;
  static isDog(obj) {
    return obj instanceof Dog;
  }

  move() {
    console.log(`${this.nameAnimal} бігає на ${this.limbAmount} лапах`);
  }

  say() {
    console.log(
      `${this.nameAnimal} "говорить" за допомогою різних звуків, 
      таких як гавкіт, виття, скиглення, гарчання та бурмотіння`
    );
  }

  eat() {
    console.log(
      `${this.nameAnimal}  харчується як м'ясом, субпродуктами та рибою, 
      так і вуглеводами з каш, овочів і фруктів, 
      а також специфічними для них кормами`
    );
  }
}




//Test
const Kesha = new Birds("Kesha", 25, 1);
console.log(Kesha);
console.log(Birds.isBirds(Kesha));
Kesha.move();
Kesha.say("чирик");
Kesha.eat();
console.log(`Вік ${Kesha.age}`);
console.log(`Ім'я ${Kesha.nameAnimal}`);
console.log(`Має стільки кінцівок: ${Kesha.limbAmount}`);

const ara = new Birds("Ara", 45, 0.5);
console.log(ara);
console.log(Birds.isBirds(ara));
ara.move();
ara.say();
ara.eat();
console.log(`Вік ${ara.age}`);
console.log(`Ім'я ${ara.nameAnimal}`);
console.log(`Вага ${ara.weight}`);
 
const nemo = new Fish("Nemo", 1, 0.5);
console.log(nemo);
console.log(Fish.isFish(nemo));
nemo.move();
nemo.say();
nemo.eat();

const acula = new Fish("Big", 50, 5000);
console.log(acula);
console.log(Fish.isFish(acula));
acula.move();
acula.say();
acula.eat();

 
const cat = new Mammals("Murca", 5, 4);
console.log(cat);
console.log(Mammals.isMammals(cat));
console.log(`Вік ${cat.age}`);
console.log(`Ім'я ${cat.nameAnimal}`);
console.log(`Має стільки кінцівок: ${cat.limbAmount}`);

const bear = new Mammals("Bear", 3, 150);
console.log(bear);
console.log(Mammals.isMammals(bear));
console.log(`Вік ${bear.age}`);
console.log(`Ім'я ${bear.nameAnimal}`);
console.log(`Вага ${bear.weight}`);
 
const maryna = new Human("Maryna", 25, 50);
console.log(maryna);
maryna.move();
maryna.say();
maryna.eat();
console.log(`Вік ${maryna.age}`);
console.log(`Ім'я ${maryna.nameAnimal}`);
console.log(`Має стільки кінцівок: ${maryna.limbAmount}`);

const ivo = new Human("Ivo", 54, 65);
console.log(ivo);
ivo.move();
ivo.say("Hello");
ivo.eat();
console.log(`Вік ${ivo.age}`);
console.log(`Ім'я ${ivo.nameAnimal}`);
console.log(`Вага ${ivo.weight}`);
 
const lion = new Predators("Simba", 10, 100);
console.log(lion);
console.log(`Вік ${lion.age}`);
console.log(`Ім'я ${lion.nameAnimal}`);
console.log(`Має стільки кінцівок: ${lion.limbAmount}`);

const crocodile = new Predators("Crocodile", 13, 150);
console.log(crocodile);
console.log(`Вік ${crocodile.age}`);
console.log(`Ім'я ${crocodile.nameAnimal}`);
console.log(`Вага ${crocodile.weight}`);
 
const kasatca = new Whales("Kasatca", 32, 5000);
console.log(kasatca);
console.log(`Вік ${kasatca.age}`);
console.log(`Ім'я ${kasatca.nameAnimal}`);
console.log(`Має стільки кінцівок: ${kasatca.limbAmount}`);

const kashalot = new Whales("Kashalot", 50, 10000);
console.log(kashalot);
console.log(`Вік ${kashalot.age}`);
console.log(`Ім'я ${kashalot.nameAnimal}`);
console.log(`Вага ${kashalot.weight}`);
 
const gorila = new Primates("Gorila", 15, 150);
console.log(gorila);
console.log(`Вік ${gorila.age}`);
console.log(`Ім'я ${gorila.nameAnimal}`);
console.log(`Має стільки кінцівок: ${gorila.limbAmount}`);

const monkey = new Primates("Monkey", 4, 50);
console.log(monkey);
console.log(Primates.isPrimates(monkey));
console.log(`Вік ${monkey.age}`);
console.log(`Ім'я ${monkey.nameAnimal}`);
console.log(`Вага ${monkey.weight}`);

 
const dolp = new Dolphin("Dolp", 6, 400);
console.log(dolp);
dolp.move();
dolp.say();
dolp.eat();
 
const bobik = new Dog("Bobik", 4, 12, 3);
console.log(bobik);
console.log(Dog.isDog(bobik));
bobik.move();
bobik.say();
bobik.eat();

const sharik = new Dog("Sharik", 12, 25);
console.log(sharik);
console.log(Dog.isDog(sharik));
sharik.move();
sharik.say();
sharik.eat();
console.log(`Вік ${sharik.age}`);
console.log(`Ім'я ${sharik.nameAnimal}`);
console.log(`Вага ${sharik.weight}`);
