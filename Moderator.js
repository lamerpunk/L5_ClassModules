import { User } from 'User.js';

export class Moderator extends User {
  #department; 

  constructor(username, reputation, isActive, department) {
    super(username, reputation, isActive);
    this.#department = department;
  }


  get department() { return this.#department; }
  set department(value) { this.#department = value; }

  show() {
    console.log(
      `[МОДЕРАТОР] Имя: ${this.username}, Репутация: ${this.reputation}, Статус: ${this.isActive ? 'Работает' : 'Отключен'}, Отдел: ${this.#department}`
    );
  }

  delete() {
    super.delete(); 
    this.#department = null; 
    console.log('Экземпляр модератора удален.');
  }

  copy() {
    return Moderator.clone(this);
  }

  static clone(moderator) {
    return new Moderator(
      moderator.username,
      moderator.reputation,
      moderator.isActive,
      moderator.department
    );
  }
}