import { Container, Ticker } from "pixi.js";
import { Coordinate } from "./../systems/utils";
import { Enemy } from "./character";
import { CollisionManager } from "./collisionManager";

export class EnemySpawner {
	container: Container = new Container;
	spawnPoints: Coordinate[] = [];
	private collisionManager: CollisionManager = new CollisionManager();
	private enemies: Enemy[] = [];
	private currentTime: number = 0;
	private spawnInterval: number = 1000;

	constructor() {
		const groundY = 514;
		const topMargin = 32;
		const spawnSegment = groundY / 4;
		this.spawnPoints.push({ x: 960, y: spawnSegment + topMargin });
		const spaceLeft = (groundY - this.spawnPoints[0].y) / 3
		for (let i = 0; i < 3; i++) {
			this.spawnPoints.push({ x: 960, y: this.spawnPoints[0].y + spaceLeft * (i + 1) });
		}
	}

	init(collisionManager: CollisionManager): void {
		this.collisionManager = collisionManager;
	}

	update(ticker: Ticker): void {
		this.enemies.forEach((enemy) => enemy.update(ticker));
		this.currentTime += ticker.deltaMS;
		if (this.currentTime >= this.spawnInterval) {
			this.spawn();
			this.currentTime = 0;
		}
	}

	addToContainer(container: Container): void {
		container.addChild(this.container);
		return;
	}

	private spawn(): void {
		const randomPicker = Math.floor(Math.random() * 4);
		const enemy = new Enemy(this.spawnPoints[randomPicker].x);
		enemy.binder.y = this.spawnPoints[randomPicker].y - enemy.binder.height;
		enemy.reverseX();
		enemy.addToContainer(this.container);
		enemy.start(this.collisionManager);
		this.enemies.push(enemy);
	}
}
