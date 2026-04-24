class Engine {
    start() {
        throw new Error("Method 'start()' must be implemented.");
    }
    stop() {
        throw new Error("Method 'stop()' must be implemented.");
    }
    setSpeed(speed) {
        throw new Error("Method 'setSpeed()' must be implemented.");
    }
}

// Gas Engine 
class GasEngine extends Engine {
    start() {
        console.log("Gas engine started");
    }
    stop() {
        console.log("Gas engine stopped");
    }
    setSpeed(speed) {
        console.log(`Gas engine speed: ${speed}`);
    }
}

// Electric Engine 
class ElectricEngine extends Engine {
    start() {
        console.log("Electric engine started");
    }
    stop() {
        console.log("Electric engine stopped");
    }
    setSpeed(speed) {
        console.log(`Electric engine speed: ${speed}`);
    }
}

//  Hybrid Engine 
class HybridEngine extends Engine {
    constructor() {
        super();
        this.gasEngine = new GasEngine();
        this.electricEngine = new ElectricEngine();
        this.operatingEngine = null;
        this.speed = 0;
    }

    start() {
        this.operatingEngine = this.electricEngine;
        this.electricEngine.start();
    }

    setSpeed(newSpeed) {
        if (newSpeed > 50 && this.speed <= 50) {
            this.gasEngine.start();
            this.electricEngine.stop();
            this.operatingEngine = this.gasEngine;
        } else if (newSpeed <= 50 && this.speed > 50) {
            this.electricEngine.start();
            this.gasEngine.stop();
            this.operatingEngine = this.electricEngine;
        }

        this.speed = newSpeed;
        this.operatingEngine.setSpeed(this.speed);
    }

    stop() {
        if (this.operatingEngine) {
            this.operatingEngine.stop();
        }
    }
}

// Car
class Car {
    constructor() {
        this.engine = null;
        this.speed = 0;
    }

    setEngine(engine) {
        this.engine = engine;
    }

    start() {
        if (this.engine) {
            this.engine.start();
        }
    }

    stop() {
        if (this.engine) {
            this.engine.stop();
        }
    }

    accelerate() {
        if (this.speed < 200) {
            this.speed += 20;
        }
        if (this.engine) {
            this.engine.setSpeed(this.speed);
        }
    }

    brake() {
        if (this.speed > 0) {
            this.speed -= 20;
        }
        if (this.engine) {
            this.engine.setSpeed(this.speed);
        }
    }
}

// Enum
const EngineType = {
    GAS: 'GAS',
    ELECTRIC: 'ELECTRIC',
    HYBRID: 'HYBRID',
};

// Factory
class CarFactory {
    static createEngine(type) {
        switch (type) {
            case EngineType.GAS:
                return new GasEngine();
            case EngineType.ELECTRIC:
                return new ElectricEngine();
            case EngineType.HYBRID:
                return new HybridEngine();
            default:
                return null;
        }
    }

    static createCar(type) {
        const car = new Car();
        car.setEngine(this.createEngine(type));
        return car;
    }
}

// Main
console.log("Gas Car");
const gasCar = CarFactory.createCar(EngineType.GAS);
gasCar.start();
gasCar.accelerate();
gasCar.stop();

console.log("\nElectric Car");
const electricCar = CarFactory.createCar(EngineType.ELECTRIC);
electricCar.start();
electricCar.accelerate();
electricCar.brake();
electricCar.stop();

console.log("\nHybrid Car");
const hybridCar = CarFactory.createCar(EngineType.HYBRID);
hybridCar.start();
hybridCar.accelerate(); 
hybridCar.accelerate(); 
hybridCar.accelerate(); 
hybridCar.brake();      
hybridCar.stop();