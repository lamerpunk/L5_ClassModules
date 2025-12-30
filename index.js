import { Moderator } from './Moderator.js';

const mod1 = new Moderator("Алексей", 100, true, "Мониторинг соцсетей");
const mod2 = new Moderator("Елена", 95, true, "Экспертиза учебных материалов");

const users = [mod1, mod2];

console.log("--- Список модераторов ---");
users.forEach(user => user.show());

console.log("\n--- Тест копирования ---");
const mod3 = mod1.copy();
mod3.username = "Алексей (Копия)";
mod3.show();

console.log("\n--- Тест удаления ---");
mod2.delete();
mod2.show(); 