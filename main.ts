namespace HUD_Status {
    let health = 100
    let stamina = 100
    let healthBar: StatusBarSprite
    let staminaBar: StatusBarSprite

    //% block="initialize HUD"
    export function initHUD() {
        healthBar = statusbars.create(40, 6, StatusBarKind.Health)
        healthBar.setColor(7, 2) // green
        healthBar.value = health
        healthBar.setPosition(30, 10)

        staminaBar = statusbars.create(40, 6, StatusBarKind.Magic)
        staminaBar.setColor(9, 1) // blue
        staminaBar.value = stamina
        staminaBar.setPosition(30, 20)

        // Default stamina regen (2 points every second)
        regenStamina(2, 1000)
    }

    //% block="set health to %value"
    export function setHealth(value: number) {
        health = Math.max(0, Math.min(100, value))
        healthBar.value = health
    }

    //% block="set stamina to %value"
    export function setStamina(value: number) {
        stamina = Math.max(0, Math.min(100, value))
        staminaBar.value = stamina
    }

    //% block="change health by %amount"
    export function changeHealth(amount: number) {
        setHealth(health + amount)
    }

    //% block="change stamina by %amount"
    export function changeStamina(amount: number) {
        setStamina(stamina + amount)
    }

    //% block="drain stamina by %amount every %interval ms"
    export function drainStamina(amount: number, interval: number) {
        game.onUpdateInterval(interval, function () {
            setStamina(stamina - amount)
        })
    }

    //% block="regenerate stamina by %amount every %interval ms"
    export function regenStamina(amount: number, interval: number) {
        game.onUpdateInterval(interval, function () {
            setStamina(stamina + amount)
        })
    }

    //% block="is player exhausted"
    export function isExhausted(): boolean {
        return stamina <= 0
    }

    //% block="is player dead"
    export function isDead(): boolean {
        return health <= 0
    }

    //% block="reset HUD to defaults"
    export function resetHUD() {
        setHealth(100)
        setStamina(100)
    }

    //% block="game over when dead"
    export function gameOverWhenDead() {
        game.onUpdate(function () {
            if (isDead()) {
                game.over(false) // false = lose, true = win
            }
        })
    }
}
