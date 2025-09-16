// Observer Pattern
class Restaurant {
    constructor(name) {
        this.name = name;
        this.observers = [];
    }

    attach(observer) {
        this.observers.push(observer);
    }

    notify(order) {
        this.observers.forEach(observer => observer.update(order));
    }

    newOrder(order) {
        addLog(`Restaurant ${this.name}: New order placed by ${order.customerName}`);
        this.notify(order);
    }
}

class DeliveryAgent {
    constructor(name) {
        this.name = name;
    }

    update(order) {
        addNotification(`${this.name} notified about order ${order.customerName}`);
    }
}

// Strategy Pattern
class DeliveryStrategy {
    calculateFee(order) {
        return 0;
    }
}

class StandardDelivery extends DeliveryStrategy {
    calculateFee(order) {
        return 5;
    }
}

class ExpressDelivery extends DeliveryStrategy {
    calculateFee(order) {
        return 10;
    }
}

class FreeDelivery extends DeliveryStrategy {
    calculateFee(order) {
        return 0;
    }
}

// Command Pattern
class Command {
    execute() {}
}

class PlaceOrderCommand extends Command {
    constructor(restaurant, order) {
        super();
        this.restaurant = restaurant;
        this.order = order;
    }

    execute() {
        this.restaurant.newOrder(this.order);
    }
}

class CancelOrderCommand extends Command {
    constructor(order) {
        super();
        this.order = order;
    }

    execute() {
        addLog(`Order by ${this.order.customerName} canceled.`);
    }
}

class TrackOrderCommand extends Command {
    constructor(order) {
        super();
        this.order = order;
    }

    execute() {
        addLog(`Tracking order by ${this.order.customerName}: In transit...`);
    }
}

class Invoker {
    setCommand(command) {
        this.command = command;
    }

    runCommand() {
        if(this.command) {
            this.command.execute();
        }
    }
}

// UI Helpers
function addNotification(msg) {
    const container = document.getElementById('notifications');
    const p = document.createElement('p');
    p.textContent = msg;
    container.appendChild(p);
}

function addLog(msg) {
    const container = document.getElementById('logs');
    const p = document.createElement('p');
    p.textContent = msg;
    container.appendChild(p);
}

// Main Code
document.addEventListener('DOMContentLoaded', () => {
    const restaurant = new Restaurant("Tasty Bites");
    const agent1 = new DeliveryAgent("Ravi");
    const agent2 = new DeliveryAgent("Sita");
    restaurant.attach(agent1);
    restaurant.attach(agent2);

    const invoker = new Invoker();

    let currentOrder = null;

    const placeBtn = document.getElementById('placeOrderBtn');
    const trackBtn = document.getElementById('trackOrderBtn');
    const cancelBtn = document.getElementById('cancelOrderBtn');

    placeBtn.addEventListener('click', () => {
        const name = document.getElementById('customerName').value;
        const items = document.getElementById('items').value;
        const type = document.getElementById('deliveryType').value;

        if(!name || !items) {
            alert("Please fill in all fields.");
            return;
        }

        currentOrder = {
            customerName: name,
            items: items.split(',').map(i => i.trim())
        };

        let strategy;
        if(type === 'standard') {
            strategy = new StandardDelivery();
        } else if(type === 'express') {
            strategy = new ExpressDelivery();
        } else {
            strategy = new FreeDelivery();
        }

        const fee = strategy.calculateFee(currentOrder);
        document.getElementById('fee').textContent = `$${fee}`;

        const command = new PlaceOrderCommand(restaurant, currentOrder);
        invoker.setCommand(command);
        invoker.runCommand();
    });

    trackBtn.addEventListener('click', () => {
        if(!currentOrder) {
            alert("Place an order first.");
            return;
        }
        const command = new TrackOrderCommand(currentOrder);
        invoker.setCommand(command);
        invoker.runCommand();
    });

    cancelBtn.addEventListener('click', () => {
        if(!currentOrder) {
            alert("Place an order first.");
            return;
        }
        const command = new CancelOrderCommand(currentOrder);
        invoker.setCommand(command);
        invoker.runCommand();
    });
});
