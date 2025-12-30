export class User {
  #username;      
  #reputation;    
  #isActive;      

  constructor(username, reputation, isActive) {
    this.#username = username;
    this.#reputation = reputation;
    this.#isActive = isActive;
  }

  get username() { return this.#username; }
  set username(value) { this.#username = value; }

  get reputation() { return this.#reputation; }
  set reputation(value) { this.#reputation = value; }

  get isActive() { return this.#isActive; }
  set isActive(value) { this.#isActive = value; }

  show() {
    console.log(`Пользователь: ${this.#username}, Репутация: ${this.#reputation}, Активен: ${this.#isActive}`);
  }

  delete() {
    this.#username = null;
    this.#reputation = null;
    this.#isActive = false;
    console.log('Экземпляр пользователя очищен.');
  }

  copy() {
    return User.clone(this);
  }

  static clone(user) {
    return new User(user.username, user.reputation, user.isActive);
  }

  #banAccount() {
    this.#isActive = false;
    this.#reputation = 0;
    console.log(`Аккаунт ${this.#username} был заблокирован.`);
  }

  ban() {
    this.#banAccount();
  }
}