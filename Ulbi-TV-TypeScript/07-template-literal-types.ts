// Template Literal Types
// Создание типов на основе строковых шаблонов

type EventName = 'click' | 'change';

type EventHandler = `on${EventName}`; // 'onClick' | 'onChange'

type UserId = `user_id_${string}`; // Любая строка начинающаяся с 'user_id_'

