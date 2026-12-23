namespace SpriteKind {
    export const PickupRange = SpriteKind.create()
    export const Border = SpriteKind.create()
    export const Upgrade = SpriteKind.create()
    export const Cursor = SpriteKind.create()
    export const UIBorder = SpriteKind.create()
    export const UpgradeBackground = SpriteKind.create()
    export const UpgradeBox = SpriteKind.create()
    export const ItemDrop = SpriteKind.create()
    export const BossEnemy = SpriteKind.create()
    export const Skip = SpriteKind.create()
    export const Abilities = SpriteKind.create()
    export const Screen = SpriteKind.create()
    export const Reroll = SpriteKind.create()
}
namespace StatusBarKind {
    export const Experience = StatusBarKind.create()
}
sprites.onOverlap(SpriteKind.Cursor, SpriteKind.Reroll, function (sprite, otherSprite) {
    if (Rerolls > 0) {
        sprite.sayText("Reroll Upgrade?", 500, false)
        if (controller.A.isPressed()) {
            Rerolls += -1
            sprites.destroyAllSpritesOfKind(SpriteKind.Cursor, effects.ashes, 200)
            sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBox, effects.ashes, 200)
            sprites.destroyAllSpritesOfKind(SpriteKind.Border, effects.ashes, 200)
            sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBackground, effects.disintegrate, 200)
            sprites.destroyAllSpritesOfKind(SpriteKind.Skip, effects.disintegrate, 200)
            sprites.destroyAllSpritesOfKind(SpriteKind.Reroll, effects.disintegrate, 200)
            PauseAndMakeUpgrade()
        }
    } else {
        sprite.sayText("No rerolls!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    if (sprites.readDataNumber(otherSprite, "ProjectileStrength") == 0) {
        otherSprite.destroy()
    }
    if (!(sprites.readDataBoolean(sprite, "Invincibility"))) {
        sprites.setDataBoolean(sprite, "Invincibility", true)
        if (Math.percentChance(CritChance)) {
            sprites.changeDataNumberBy(sprite, "EnemyLife", BulletDamage * -1 * CritMultiplier)
            CreateCritDamageNumbers(otherSprite)
        } else {
            sprites.changeDataNumberBy(sprite, "EnemyLife", BulletDamage * -1)
            CreateDamageNumbers(otherSprite)
        }
        if (sprites.readDataNumber(otherSprite, "ProjectileStrength") == 0) {
            otherSprite.destroy()
        } else {
            sprites.changeDataNumberBy(otherSprite, "ProjectileStrength", -1)
        }
        if (sprites.readDataNumber(sprite, "EnemyLife") <= 0) {
            sprite.destroy(effects.ashes, 100)
        } else {
            if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
                animation.runImageAnimation(
                sprite,
                assets.animation`EnemyHurtLeft`,
                100,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
                animation.runImageAnimation(
                sprite,
                assets.animation`SmallEnemyDamagedAni`,
                120,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 2) {
                animation.runImageAnimation(
                sprite,
                assets.animation`BatEnemyDamaged`,
                70,
                true
                )
            } else {
            	
            }
            pause(200)
            sprites.setDataBoolean(sprite, "Invincibility", false)
            animation.stopAnimation(animation.AnimationTypes.All, sprite)
            if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
                animation.runImageAnimation(
                sprite,
                assets.animation`EnemyMove2`,
                100,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
                animation.runImageAnimation(
                sprite,
                assets.animation`SmallEnemyMove`,
                120,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 2) {
                animation.runImageAnimation(
                sprite,
                assets.animation`BatEnemyMove`,
                70,
                true
                )
            } else {
            	
            }
        }
    } else {
    	
    }
})
sprites.onDestroyed(SpriteKind.BossEnemy, function (sprite) {
    Coin = sprites.create(assets.image`Coin`, SpriteKind.Food)
    Coin.z = -1
    Coin.setPosition(sprite.x, sprite.y)
    EnemyDropChoice = randint(0, 1)
    EnemyItemDrop = sprites.create(EnemyDropList[EnemyDropChoice], SpriteKind.ItemDrop)
    sprites.setDataNumber(EnemyItemDrop, "ItemDrop", EnemyDropChoice)
    EnemyItemDrop.setPosition(sprite.x + randint(-10, 10), sprite.y + randint(-10, 10))
    EnemyItemDrop.z = -2
})
function CreateDifficultyMenu () {
    MenuDifficulty.setButtonEventsEnabled(true)
    MenuDifficulty.setPosition(33, 68)
    MenuDifficulty.setMenuStyleProperty(miniMenu.MenuStyleProperty.Rows, 1)
    MenuDifficulty.setMenuStyleProperty(miniMenu.MenuStyleProperty.Columns, 4)
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 11)
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Border, miniMenu.createBorderBox(
    0,
    0,
    0,
    2
    ))
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.BorderColor, 13)
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Background, 6)
    MenuDifficulty.setDimensions(100, 48)
    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.IconOnly, 1)
    MenuDifficulty.setFrame(assets.image`Border`)
    MenuDifficulty.onButtonPressed(controller.right, function (selection, selectedIndex) {
        if (selection == "Custom") {
            MenuDifficulty.setButtonEventsEnabled(false)
            OnExitMenu = true
            MenuDifficulty.setTitle("Exit?")
            MenuExit.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 6)
            MenuDifficulty.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 11)
            MenuExit.setButtonEventsEnabled(true)
        } else {
            MenuDifficulty.moveSelection(miniMenu.MoveDirection.Right)
        }
    })
    MenuExit.onButtonPressed(controller.left, function (selection, selectedIndex) {
        OnExitMenu = false
        MenuExit.setButtonEventsEnabled(false)
        MenuDifficulty.setTitle("Custom")
        MenuExit.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 11)
        MenuDifficulty.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 11)
        MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Background, 6)
        MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
        MenuDifficulty.setButtonEventsEnabled(true)
    })
    MenuExit.onButtonPressed(controller.A, function (selection, selectedIndex) {
        DifficultyMenuing = false
        OnExitMenu = false
        MenuDifficulty.close()
        MenuExit.close()
        OpenStartingMenu()
    })
    MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
        MenuDifficulty.setTitle(selection)
    })
}
function RoverSelected () {
    MenuCharacterSelectText.onSelectionChanged(function (selection, selectedIndex) {
        if (selection == "Rover") {
            MenuSelected()
        } else {
            MenuUnselected()
        }
    })
}
function AbilityCoolingDownAnimation () {
    if (Math.percentChance(0.25)) {
        animation.runImageAnimation(
        Ability1,
        [img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b d d d d d d d d d d d d b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b d d d d d d d d d d d d b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `],
        50,
        false
        )
    } else if (Math.percentChance(0.5)) {
        animation.runImageAnimation(
        Ability1,
        [img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 d d d d d d b b c 
            d b d d d d d 1 1 1 1 1 1 1 b c 
            d b 1 1 1 1 1 1 d d d d d d b c 
            d b d d d d d d 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 d d d d d d c c 
            c b d d d d d d 1 1 1 1 1 1 b c 
            b b 1 1 1 1 1 1 d d d d d d c c 
            c c d d d d d d 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 d d d d d d c c 
            b c d d d d d d 1 1 1 1 1 1 c c 
            c c 1 1 1 1 1 1 d d d d d d c c 
            c c c d d d d d 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b b b b b b b b b b b b b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b b b b b b b b b b b b b b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b b b b b b b b b b b b b c c 
            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            b b b b b b b b b b b b b b c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c b b b b b b b b b b b b c c 
            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c b b b b b b b b b b b b c c 
            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b d d d d d d d d d d d d b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c d d d d d d d d d d c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `],
        50,
        false
        )
    } else if (Math.percentChance(0.5)) {
        animation.runImageAnimation(
        Ability1,
        [img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
            d b d d d d d d d d d d d d b c 
            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
            d b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c b d d d d d d d d d d d d b c 
            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            b c d d d d d d d d d d d d c c 
            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
            c c c d d d d d d d d d d c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b 1 d d 1 1 d d 1 1 d b b c 
            d b d d 1 1 d d 1 1 d d 1 1 b c 
            d b 1 1 d d 1 1 d d 1 1 d d b c 
            d b d d 1 1 d d 1 1 d d 1 1 b c 
            b b 1 1 d d 1 1 d d 1 1 d d c c 
            c b d d 1 1 d d 1 1 d d 1 1 b c 
            b b 1 1 d d 1 1 d d 1 1 d d c c 
            c c d d 1 1 d d 1 1 d d 1 1 c c 
            c c 1 1 d d 1 1 d d 1 1 1 1 c c 
            b c d d 1 1 d d 1 1 1 1 1 1 c c 
            c c 1 1 d d 1 1 1 1 1 1 1 1 c c 
            c c c d 1 1 1 1 1 1 1 1 1 c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `,img`
            . d d d d d b b c b c c c c c . 
            d d b b b b b b b b b b b b d c 
            d b b d 1 1 d d 1 1 d d 1 b b c 
            d b 1 1 d d 1 1 d d 1 1 d d b c 
            d b d d 1 1 d d 1 1 d d 1 1 b c 
            d b 1 1 d d 1 1 d d 1 1 d d b c 
            b b d d 1 1 d d 1 1 d d 1 1 c c 
            c b 1 1 d d 1 1 d d 1 1 d d b c 
            b b d d 1 1 d d 1 1 d d 1 1 c c 
            c c 1 1 d d 1 1 d d 1 1 d d c c 
            c c 1 1 1 1 d d 1 1 d d 1 1 c c 
            b c 1 1 1 1 1 1 d d 1 1 d d c c 
            c c 1 1 1 1 1 1 1 1 d d 1 1 c c 
            c c c 1 1 1 1 1 1 1 1 1 d c c c 
            c b c c c c c c c c c c c c b c 
            . c c c c c c c c c c c c c c . 
            `],
        50,
        false
        )
    } else {
    	
    }
}
function EnemyOverlap (mySprite: Sprite, mySprite2: Sprite) {
    if (Pause == 0) {
        // If Sprite is colliding Left of OtherSprite
        // If Sprite is colliding Right of OtherSprite
        // If Sprite is colliding Down of OtherSprite
        // If Sprite is colliding Up of OtherSprite--
        if (mySprite.x < mySprite2.x) {
            timer.background(function () {
                mySprite.setVelocity(-10, randint(-10, 10))
            })
        } else if (mySprite.x > mySprite2.x) {
            timer.background(function () {
                mySprite.setVelocity(10, randint(-10, 10))
            })
        } else if (mySprite.y < mySprite2.y) {
            timer.background(function () {
                mySprite.setVelocity(randint(-10, 10), -10)
            })
        } else if (mySprite.y > mySprite2.y) {
            timer.background(function () {
                mySprite.setVelocity(randint(-10, 10), 10)
            })
        }
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.BossEnemy, function (sprite, otherSprite) {
    if (AbilityRampage) {
        if (blockSettings.readNumber("Character") == 0) {
            otherSprite.vy = sprite.vy * 2
            otherSprite.vx = sprite.vx * 2
        }
    } else {
        PlayerDamaged()
    }
})
function FlyerAbility () {
    timer.throttle("action", 8000, function () {
        AbilityHeal = true
        Invincibility = 0
        Robot.sayText("+1 Health!", 1000, true)
        info.changeLifeBy(1)
        timer.after(3000, function () {
            scene.cameraShake(2, 500)
            timer.after(500, function () {
                AbilityCoolingDown = true
                Invincibility = 1
                AbilityHeal = false
                timer.after(4500, function () {
                    AbilityCoolingDown = false
                })
            })
        })
    })
}
function CreateDamageNumbers (mySprite: Sprite) {
    DmgNumber = textsprite.create(convertToText(BulletDamage), 0, 1)
    DmgNumber.setMaxFontHeight(5)
    DmgNumber.setOutline(1, 15)
    DmgNumber.z = 100
    DmgNumber.setPosition(mySprite.x, mySprite.y)
    timer.after(200, function () {
        for (let index = 0; index < 10; index++) {
            pause(20)
            scaling.scaleByPercent(DmgNumber, -10, ScaleDirection.Uniformly, ScaleAnchor.Middle)
        }
        sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    })
}
function CreateProjectiles () {
    if (sprites.readDataNumber(projectile, "Direction") == 1) {
        animation.runImageAnimation(
        projectile,
        assets.animation`BulletUp`,
        100,
        true
        )
    } else if (sprites.readDataNumber(projectile, "Direction") == 2) {
        animation.runImageAnimation(
        projectile,
        assets.animation`BulletDown`,
        100,
        true
        )
    } else if (sprites.readDataNumber(projectile, "Direction") == 3) {
        animation.runImageAnimation(
        projectile,
        assets.animation`BulletLeft`,
        100,
        true
        )
    } else if (sprites.readDataNumber(projectile, "Direction") == 4) {
        animation.runImageAnimation(
        projectile,
        assets.animation`BulletRight`,
        100,
        true
        )
    }
}
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.BossEnemy, function (sprite, otherSprite) {
    if (Pause == 0) {
        // If Sprite is colliding Left of OtherSprite
        // If Sprite is colliding Down of OtherSprite
        // If Sprite is colliding Up of OtherSprite
        if (sprite.x < otherSprite.x) {
            timer.background(function () {
                sprite.setVelocity(-20, randint(-20, 20))
            })
        } else if (sprite.y < otherSprite.y) {
            timer.background(function () {
                sprite.setVelocity(randint(-20, 20), -20)
            })
        } else if (sprite.y > otherSprite.y) {
            timer.background(function () {
                sprite.setVelocity(randint(-20, 20), 20)
            })
        }
    }
})
function CreateCritDamageNumbers (mySprite: Sprite) {
    DmgNumber = textsprite.create("" + convertToText(BulletDamage * CritMultiplier) + "!", 0, 2)
    DmgNumber.setMaxFontHeight(15)
    DmgNumber.setOutline(1, 15)
    DmgNumber.z = 100
    DmgNumber.setPosition(mySprite.x, mySprite.y)
    timer.after(200, function () {
        for (let index = 0; index < 10; index++) {
            pause(20)
            scaling.scaleByPercent(DmgNumber, -10, ScaleDirection.Uniformly, ScaleAnchor.Middle)
        }
        sprites.destroyAllSpritesOfKind(SpriteKind.Text)
    })
}
function UpgradeSpriteArrays () {
    RarityList = [
    assets.image`BronzeTier`,
    assets.image`SilverTier`,
    assets.image`GoldTier`,
    assets.image`DiamondTier`,
    assets.image`SuperTier`
    ]
    UpgradeList = [
    assets.image`ChangeGear`,
    assets.image`Magnet`,
    assets.image`Coolant`,
    assets.image`Fuel`,
    assets.image`Plating`,
    assets.image`BulletAmountUpgrade`,
    assets.image`BulletPierceUpgrade`,
    assets.image`DropChanceUpgrade`,
    assets.image`BulletDamageUpgrade`,
    assets.image`CritChanceUpgrade`,
    assets.image`CritMultiplierUpgrade`,
    assets.image`CPU`
    ]
    UpgradeAnimations = [
    assets.animation`GearShiftUpgrade`,
    assets.animation`MagnetUpgradeAnimation`,
    assets.animation`CoolantUpgradeAnimation`,
    assets.animation`BulletFuelAnimation`,
    assets.animation`PlatingUpgradeAnimation`,
    assets.animation`BulletCountAnimation`,
    assets.animation`BulletPierceUpgradeAnimation`,
    assets.animation`DropChanceAnimation`,
    assets.animation`BulletDamageAnimation`,
    assets.animation`CritChanceAnimation`,
    assets.animation`CritMultiplierAnimation`,
    assets.animation`CPUUpgradeAnimation`
    ]
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (blockSettings.readNumber("Character") == 0) {
        RoverAbility()
    } else if (blockSettings.readNumber("Character") == 1) {
        TriwalkerAbility()
    } else if (blockSettings.readNumber("Character") == 2) {
        FlyerAbility()
    }
})
function EnemyVariables () {
    if (blockSettings.readNumber("Difficulty") == 1) {
        CreateEasyDifficultyVariables()
    } else if (blockSettings.readNumber("Difficulty") == 2) {
        CreateMediumDifficultyVariables()
    } else if (blockSettings.readNumber("Difficulty") == 3) {
        CreateHardDifficultyVariables()
    } else if (blockSettings.readNumber("Difficulty") == 4) {
        CreateCustomDifficultyVariables()
    }
}
function RobotDamagedAnimation () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`DamageRight`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`DamageLeft`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`DamageReadyRight`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`DamageReadyLeft`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
}
function TextArrays () {
    UpgradeTextList = [
    "Gear shift",
    "Pickup Strength",
    "more Cooling",
    "Bullet fuel",
    "Plating",
    "Extra Barrel(s)",
    "Bullet Pierce",
    "Item Drop chance",
    "Bullet Power",
    "Bullet Precision",
    "Critical Damage",
    "CPU"
    ]
    BetterUpgradeTextList = [
    "Movement speed",
    "Pickup range",
    "Fire rate",
    "Bullet size",
    "Life Count",
    "Bullet count ",
    "Bullet Pierce ",
    "Item Drop chance",
    "Bullet Damage",
    "Critical Chance",
    "Critical Multiplier",
    "Max Life"
    ]
}
function FlyerAnimation () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerWalkRightAnimation`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerWalkLeftAnimation`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerIdleRightAnimation`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerIdleLeftAnimation`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
}
function RoverAbility () {
    timer.throttle("action", 10000, function () {
        AbilityRampage = true
        timer.after(3000, function () {
            Invincibility = 0
            scene.cameraShake(2, 500)
            timer.after(500, function () {
                AbilityCoolingDown = true
                Invincibility = 1
                AbilityRampage = false
                timer.after(6500, function () {
                    AbilityCoolingDown = false
                })
            })
        })
    })
}
function TriwalkerAbility () {
    timer.throttle("action", 10000, function () {
        AbilityTurret = true
        characterAnimations.setCharacterAnimationsEnabled(Robot, false)
        controller.moveSprite(Robot, 0, 0)
        timer.background(function () {
            imagemorph.morph(Robot, img`
                . . . . . . . . . . f . . . . . 
                . . . . . . . . f . f . . . . . 
                . . . . . . c c c c f f . . . . 
                . . . . . c b b b b b b f . . . 
                . c c c c b 9 7 9 b 7 c f . . . 
                . . . f f c c c c c c c f . . . 
                . . . . . f f f f f f f . . . . 
                . . . . . . f f f c f . . . . . 
                . . . e . d c c d c c d . e . . 
                . . b e c d e e d e e d c e b . 
                . . b e f f e b e b e f f e b . 
                . b b e b f c b b b e f b e b b 
                . b e f f . . e b e . . f f e b 
                . b c . . . . c b c . . . . c b 
                . c . . . . . . c . . . . . . c 
                . f . . . . . . f . . . . . . f 
                `)
        })
        scene.cameraShake(4, 500)
        timer.after(500, function () {
            timer.background(function () {
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 669, 811, 255, 159, 500, SoundExpressionEffect.Warble, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                animation.runImageAnimation(
                Robot,
                [img`
                    . . . . . . . . . . f . . . . . 
                    . . . . . . . . f . f . . . . . 
                    . . . . . . c c c c f f . . . . 
                    . . . . . c b b b b b b f . . . 
                    . c c c c b 9 7 9 b 7 c f . . . 
                    . . . f f c c c c c c c f . . . 
                    . . . . . f f f f f f f . . . . 
                    . . . . . . f f f c f . . . . . 
                    . . . e . d c c d c c d . e . . 
                    . . b e c d e e d e e d c e b . 
                    . . b e f f e b e b e f f e b . 
                    . b b e b f c b b b e f b e b b 
                    . b e f f . . e b e . . f f e b 
                    . b c . . . . c b c . . . . c b 
                    . c . . . . . . c . . . . . . c 
                    . f . . . . . . f . . . . . . f 
                    `,img`
                    . . . . . . . . . f . . . . . . 
                    . . . . . . . f . f . . . . . . 
                    . . . . . . c c c c f f . . . . 
                    . . . . . c b b b b b b f . . . 
                    . . . . . c 7 9 c c 7 9 f . . . 
                    . . . . . c c c f f c c f . . . 
                    . . . . . f f f f f f f . . . . 
                    . . . . . . f f f c f . . . . . 
                    . . . e . c d c c d c c . e . . 
                    . . b e c c e e c e e c c e b . 
                    . . b e f f e b e b e f f e b . 
                    . b b e b f c b b b e f b e b b 
                    . b e f f . . e b e . . f f e b 
                    . b c . . . . c b c . . . . c b 
                    . c . . . . . . c . . . . . . c 
                    . f . . . . . . f . . . . . . f 
                    `,img`
                    . . . . . . . . f . . . . . . . 
                    . . . . . . f . f . . . . . . . 
                    . . . . . f f c c c c . . . . . 
                    . . . . f b b b b b b c . . . . 
                    . . . . f c 7 b 9 7 9 b c c c c 
                    . . . . f c c c c c c c f f . . 
                    . . . . . f f f f f f f . . . . 
                    . . . . . . f c f f f . . . . . 
                    . . . e . c c d c c d c . e . . 
                    . . b e c c e e c e e c c e b . 
                    . . b e f f e b e b e f f e b . 
                    . b b e b f c b b b e f b e b b 
                    . b e f f . . e b e . . f f e b 
                    . b c . . . . c b c . . . . c b 
                    . c . . . . . . c . . . . . . c 
                    . f . . . . . . f . . . . . . f 
                    `],
                70,
                true
                )
                timer.after(50, function () {
                    BulletPierce += 20
                    BulletDamage += 20
                    CritChance += 50
                    Shoot(1, 1, 24, 380, assets.image`TriwalkerBullet`, false)
                    timer.after(500, function () {
                        scene.cameraShake(4, 500)
                        animation.stopAnimation(animation.AnimationTypes.All, Robot)
                        animation.runImageAnimation(
                        Robot,
                        [img`
                            . . . . . . . . . . f . . . . . 
                            . . . . . . . . f . f . . . . . 
                            . . . . . . c c c c f f . . . . 
                            . . . . . c b b b b b b f . . . 
                            . c c c c b 9 7 9 b 7 c f . . . 
                            . . . f f c c c c c c c f . . . 
                            . . . . . f f f f f f f . . . . 
                            . . . . . . f f f c f . . . . . 
                            . . . e . d c c d c c d . e . . 
                            . . b e c d e e d e e d c e b . 
                            . . b e f f e b e b e f f e b . 
                            . b b e b f c b b b e f b e b b 
                            . b e f f . . e b e . . f f e b 
                            . b c . . . . c b c . . . . c b 
                            . c . . . . . . c . . . . . . c 
                            . f . . . . . . f . . . . . . f 
                            `,img`
                            . . . . . . . . . . f . . . . . 
                            . . . . . . . c f c f . . . . . 
                            . . . . . . c b c b b . . . . . 
                            . . c . . c b 7 b b 7 f . . . . 
                            . c . c c b . . 9 c c b f . . . 
                            . . . f f c 9 c c f f c f . . . 
                            . . . . . f c f f . . c f . . . 
                            . . . . . . f f f c f f . . . . 
                            . . . e . d c c d c c d . e . . 
                            . . b e c d e e d e e d c e b . 
                            . . b e f f e b e b e f f e b . 
                            . b b e b f c b b b e f b e b b 
                            . b e f f . . e b e . . f f e b 
                            . b c . . . . c b c . . . . c b 
                            . c . . . . . . c . . . . . . c 
                            . f . . . . . . f . . . . . . f 
                            `,img`
                            . . . . . . . . f . f . . . . . 
                            . . . . . . . c c . f . . . . . 
                            . . . . . . b b b c c f f . . . 
                            . . . . . c . . . b b b f . . . 
                            c c c c b 9 . 7 9 . b 7 c f . . 
                            . . . f f c c c c . c c c f . . 
                            . . . . . f f f f f f f . . . . 
                            . . . . . . f f f c f . . . . . 
                            . . . e . d c c d c c d . e . . 
                            . . b e c d e e d e e d c e b . 
                            . . b e f f e b e b e f f e b . 
                            . b b e b f c b b b e f b e b b 
                            . b e f f . . e b e . . f f e b 
                            . b c . . . . c b c . . . . c b 
                            . c . . . . . . c . . . . . . c 
                            . f . . . . . . f . . . . . . f 
                            `,img`
                            . . . . . . . . . . . . . . . . 
                            . . . . . . b b c b c c f . . . 
                            . . . . . b b c c c c f f . . . 
                            . b 7 1 . b 7 7 7 6 f b f . . . 
                            . . c 7 1 1 6 f 1 7 f c f f . . 
                            . . . . . b 7 6 6 6 . f c f . . 
                            . . . . . c c c f f . f f . . . 
                            . . . . . . f f f c f . . . . . 
                            . . . e . d c c d c c d . e . . 
                            . . b e c d e e d e e d c e b . 
                            . . b e f f e b e b e f f e b . 
                            . b b e b f c b b b e f b e b b 
                            . b e f f . . e b e . . f f e b 
                            . b c . . . . c b c . . . . c b 
                            . c . . . . . . c . . . . . . c 
                            . f . . . . . . f . . . . . . f 
                            `,img`
                            . . . . . . b b c b c c f . . . 
                            . . . . b b c . . c c c f f . . 
                            . . . . . b 7 7 7 6 f b f . . . 
                            . . . . . b 7 1 1 . . 7 f c f . 
                            . . . . c 7 1 1 . . . 6 f c f . 
                            . . . . b 7 6 6 . 6 f c f . . . 
                            . . . . . c c c f f f f . . . . 
                            . . . . . . f f f c f . . . . . 
                            . . . e . d c c d c c d . e . . 
                            . . b e c d e e d e e d c e b . 
                            . . b e f f e b e b e f f e b . 
                            . b b e b f c b b b e f b e b b 
                            . b e f f . . e b e . . f f e b 
                            . b c . . . . c b c . . . . c b 
                            . c . . . . . . c . . . . . . c 
                            . f . . . . . . f . . . . . . f 
                            `],
                        100,
                        false
                        )
                        timer.after(500, function () {
                            AbilityCoolingDown = true
                            BulletPierce += -20
                            BulletDamage += -20
                            CritChance += -50
                            characterAnimations.setCharacterAnimationsEnabled(Robot, true)
                            if (Pause == 0) {
                                controller.moveSprite(Robot, PlayerSpeed, PlayerSpeed)
                            }
                            AbilityTurret = false
                            timer.after(8450, function () {
                                AbilityCoolingDown = false
                            })
                        })
                    })
                })
            })
        })
    })
}
sprites.onOverlap(SpriteKind.Cursor, SpriteKind.UpgradeBox, function (sprite, otherSprite) {
    ShowUpgrade(otherSprite)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (GameOver == 1) {
        game.reset()
    }
})
sprites.onDestroyed(SpriteKind.Cursor, function (sprite) {
	
})
controller.player2.onButtonEvent(ControllerButton.Down, ControllerButtonEvent.Pressed, function () {
    if (!(AbilityRampage)) {
        Shoot(270, 2, BulletAmount, BulletSpread, assets.image`ProjectileEmpty`, true)
    }
})
function CreateUpgradeMenu () {
    Background = sprites.create(assets.image`ChooseUpgrade`, SpriteKind.UpgradeBackground)
    IconSkip = sprites.create(assets.image`SkipUI`, SpriteKind.Skip)
    IconReroll = sprites.create(assets.image`IconSkip`, SpriteKind.Reroll)
    IconSkip.setPosition(Robot.x + 25, Robot.y + 25)
    IconReroll.setPosition(Robot.x - 25, Robot.y + 25)
    IconSkip.z = 40
    IconReroll.z = 40
    Background.setPosition(Robot.x, Robot.y - 9)
    Background.z = 40
    CreateUpgrade()
    Upgrade1.setPosition(Robot.x - 48, Robot.y)
    Rarity.setPosition(Upgrade1.x, Upgrade1.y)
    CreateUpgrade()
    Upgrade1.setPosition(Robot.x, Robot.y)
    Rarity.setPosition(Upgrade1.x, Upgrade1.y)
    CreateUpgrade()
    Upgrade1.setPosition(Robot.x + 48, Robot.y)
    Rarity.setPosition(Upgrade1.x, Upgrade1.y)
    CreateMousePointer()
}
sprites.onCreated(SpriteKind.BossEnemy, function (sprite) {
    sprite.z = 10
    sprites.setDataNumber(sprite, "EnemyLife", BossLife)
    sprites.setDataNumber(sprite, "EnemyType", EnemyChoice)
    if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
        animation.runImageAnimation(
        sprite,
        assets.animation`BigBossMove2`,
        100,
        true
        )
    } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
        animation.runImageAnimation(
        sprite,
        assets.animation`MinisMove2`,
        100,
        true
        )
    } else if (sprites.readDataNumber(sprite, "EnemyType") == 2) {
        animation.runImageAnimation(
        sprite,
        assets.animation`B`,
        100,
        true
        )
    } else if (sprites.readDataNumber(sprite, "EnemyType") == 3) {
        animation.runImageAnimation(
        sprite,
        assets.animation`SlimyBossMove`,
        100,
        true
        )
    } else {
    	
    }
    scaling.scaleByPixels(sprite, EnemySize + 5, ScaleDirection.Uniformly, ScaleAnchor.Middle)
    if (Math.percentChance(25)) {
        // Down
        sprite.setPosition(Robot.x + randint(-160, 170), Robot.y + randint(120, 130))
    } else if (Math.percentChance(25)) {
        // Up
        sprite.setPosition(Robot.x - randint(-170, 170), Robot.y - randint(120, 130))
    } else if (Math.percentChance(25)) {
        // Left
        sprite.setPosition(Robot.x + randint(-160, -170), Robot.y + randint(120, 130))
    } else {
        // Right
        sprite.setPosition(Robot.x - randint(130, 140), Robot.y - randint(130, -130))
    }
})
function TriwalkerAnimation () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerWalkRightAni`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerWalkLeftAni`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerLeftIdleAni`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerRightIdleAni2`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
}
sprites.onOverlap(SpriteKind.Food, SpriteKind.PickupRange, function (sprite, otherSprite) {
    sprite.follow(Robot, PlayerSpeed * 10)
})
function RobotRampageAnimations () {
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . c c b c b b b b . . . . . 
        . . c c 1 d d d d d 1 b . . . . 
        . . f b c 1 1 d d 1 1 1 b . . . 
        . . c b b c c c c c c c c b . . 
        . . f c b c e 2 2 2 2 2 2 c . . 
        . . f c b f 2 1 2 2 2 2 1 b . . 
        . . f c b f e 2 1 2 2 1 2 b . . 
        . . f c c f e 2 2 2 2 2 2 c . . 
        . . . f c f e e e e e 2 e c . . 
        . . . . f f f f f f f c c c . . 
        . . . . . f f f c f c . . . . . 
        . f f d d d c f f f f d d d c . 
        f c c c b b b c 4 c 4 f b b b c 
        f b c f d d d c b 9 c f d d d c 
        f d b f b b b f b b b f b b b c 
        f d d f d d d c f f f f d d d f 
        . f f f f c f . . f f f f f c . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . c c b c b b b b . . . . 
        . . . c c 1 d d d d d 1 b . . . 
        . . . f b c 1 1 d d 1 1 1 b . . 
        . . . c b b c c c c c c c c b . 
        . . . f c b c e 2 2 2 2 2 2 c . 
        . . . f c b f 2 2 2 2 2 2 2 b . 
        . . . f c b f e 2 2 2 2 2 2 b . 
        . . . f c c f e 2 2 2 2 2 2 c . 
        . . . . f c f e e e e e 2 e c . 
        . . . . . f f f f f f f c c c . 
        . . . . . . f f f c f c . . . . 
        . f f b b b c f f f f b b b c . 
        f c c f d d d c a c a f d d d c 
        f b c f b b b c b 2 c f b b b c 
        f d b f d d d f b b b f d d d c 
        f d d c b b b c f f f c b b b f 
        . f f f f c f . . f f f f f c . 
        `,img`
        . . . . c c b c b b b b . . . . 
        . . . c c 1 d d d d d 1 b . . . 
        . . . f b c 1 1 d d 1 1 1 b . . 
        . . . c b b c c c c c c c c b . 
        . . . f c b c e 2 2 2 2 2 2 c . 
        . . . f c b f 2 1 2 2 2 2 1 b . 
        . . . f c b f e 2 1 2 2 1 2 b . 
        . . . f c c f e 2 2 2 2 2 2 c . 
        . . . . f c f e e e e e 2 e c . 
        . . . . . f f f f f f f c c c . 
        . . . . . . f f f c f c . . . . 
        . f f b b b c f f f f b b b c . 
        f c c f d d d c 2 c 2 f d d d c 
        f b c f b b b c b a c f b b b c 
        f d b f d d d f b b b f d d d c 
        f d d c b b b c f f f c b b b f 
        . f f f f c f . . f f f f f c . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . c c b c b b b b . . . . . 
        . . c c 1 d d d d d 1 b . . . . 
        . . f b c 1 1 d d 1 1 1 b . . . 
        . . c b b c c c c c c c c b . . 
        . . f c b c e 2 2 2 2 2 2 c . . 
        . . f c b f 2 2 2 2 2 2 2 b . . 
        . . f c b f e 2 2 2 2 2 2 b . . 
        . . f c c f e 2 2 2 2 2 2 c . . 
        . . . f c f e e e e e 2 e c . . 
        . . . . f f f f f f f c c c . . 
        . . . . . f f f c f c . . . . . 
        . f f d d d c f f f f d d d c . 
        f c c c b b b c a c 2 f b b b c 
        f b c f d d d c b 4 c f d d d c 
        f d b f b b b f b b b f b b b c 
        f d d f d d d c f f f f d d d f 
        . f f f f c f . . f f f f f c . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . b b b b c b c c . . . 
        . . . . b 1 d d d d d 1 c c . . 
        . . . b 1 1 1 d d 1 1 c b f . . 
        . . b c c c c c c c c b b c . . 
        . . c 2 2 2 2 2 2 e c b c f . . 
        . . b 1 2 2 2 2 1 2 f b c f . . 
        . . b 2 1 2 2 1 2 e f b c f . . 
        . . c 2 2 2 2 2 2 e f c c f . . 
        . . c e 2 e e e e e f c f . . . 
        . . c c c f f f f f f f . . . . 
        . . . . . c f c f f f . . . . . 
        . c d d d f f f f c d d d f f . 
        c b b b f 4 c 4 c b b b c c c f 
        c d d d f c 9 b c d d d f c b f 
        c b b b f b b b f b b b f b d f 
        f d d d f f f f c d d d f d d f 
        . c f f f f f . . f c f f f f . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . b b b b c b c c . . . . 
        . . . b 1 d d d d d 1 c c . . . 
        . . b 1 1 1 d d 1 1 c b f . . . 
        . b c c c c c c c c b b c . . . 
        . c 2 2 2 2 2 2 e c b c f . . . 
        . b 2 2 2 2 2 2 2 f b c f . . . 
        . b 2 2 2 2 2 2 e f b c f . . . 
        . c 2 2 2 2 2 2 e f c c f . . . 
        . c e 2 e e e e e f c f . . . . 
        . c c c f f f f f f f . . . . . 
        . . . . c f c f f f . . . . . . 
        . c b b b f f f f c b b b f f . 
        c d d d f a c a c d d d f c c f 
        c b b b f c 2 b c b b b f c b f 
        c d d d f b b b f d d d f b d f 
        f b b b c f f f c b b b c d d f 
        . c f f f f f . . f c f f f f . 
        `,img`
        . . . . b b b b c b c c . . . . 
        . . . b 1 d d d d d 1 c c . . . 
        . . b 1 1 1 d d 1 1 c b f . . . 
        . b c c c c c c c c b b c . . . 
        . c 2 2 2 2 2 2 e c b c f . . . 
        . b 1 2 2 2 2 1 2 f b c f . . . 
        . b 2 1 2 2 1 2 e f b c f . . . 
        . c 2 2 2 2 2 2 e f c c f . . . 
        . c e 2 e e e e e f c f . . . . 
        . c c c f f f f f f f . . . . . 
        . . . . c f c f f f . . . . . . 
        . c b b b f f f f c b b b f f . 
        c d d d f 2 c 2 c d d d f c c f 
        c b b b f c a b c b b b f c b f 
        c d d d f b b b f d d d f b d f 
        f b b b c f f f c b b b c d d f 
        . c f f f f f . . f c f f f f . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . b b b b c b c c . . . 
        . . . . b 1 d d d d d 1 c c . . 
        . . . b 1 1 1 d d 1 1 c b f . . 
        . . b c c c c c c c c b b c . . 
        . . c 2 2 2 2 2 2 e c b c f . . 
        . . b 2 2 2 2 2 2 2 f b c f . . 
        . . b 2 2 2 2 2 2 e f b c f . . 
        . . c 2 2 2 2 2 2 e f c c f . . 
        . . c e 2 e e e e e f c f . . . 
        . . c c c f f f f f f f . . . . 
        . . . . . c f c f f f . . . . . 
        . c d d d f f f f c d d d f f . 
        c b b b f 2 c a c b b b c c c f 
        c d d d f c 4 b c d d d f c b f 
        c b b b f b b b f b b b f b d f 
        f d d d f f f f c d d d f d d f 
        . c f f f f f . . f c f f f f . 
        . . . . . . . . . . . . . . . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . b b b b c b c c . . . 
        . . . . b 1 d d d d d 1 c c . . 
        . . . b 1 1 1 d d 1 1 c b f . . 
        . . b c c c c c c c c b b c . . 
        . . c 2 2 2 2 2 2 e c b c f . . 
        . . b 1 2 2 2 2 1 2 f b c f . . 
        . . b 2 1 2 2 1 2 e f b c f . . 
        . . c 2 2 2 2 2 2 e f c c f . . 
        . . c e 2 e e e e e f c f . . . 
        . . c c c f f f f f f f . . . . 
        . . . . . c f c f f f . . . . . 
        . c d d d f f f f c d d d f f . 
        c b b b f 4 c 4 c b b b c c c f 
        c d d d f c 9 b c d d d f c b f 
        c b b b f b b b f b b b f b d f 
        f d d d f f f f c d d d f d d f 
        . c f f f f f . . f c f f f f . 
        `,img`
        . . . . . b b b b c b c c . . . 
        . . . . b 1 d d d d d 1 c c . . 
        . . . b 1 1 1 d d 1 1 c b f . . 
        . . b c c c c c c c c b b c . . 
        . . c 2 2 2 2 2 2 e c b c f . . 
        . . b 2 2 2 2 2 2 2 f b c f . . 
        . . b 2 2 2 2 2 2 e f b c f . . 
        . . c 2 2 2 2 2 2 e f c c f . . 
        . . c e 2 e e e e e f c f . . . 
        . . c c c f f f f f f f . . . . 
        . . . . . c f c f f f . . . . . 
        . c b b b f f f f c b b b f f . 
        c d d d f 2 c 2 c d d d f c c f 
        c b b b f c a b c b b b f c b f 
        c d d d f b b b f d d d f b d f 
        f b b b c f f f c b b b c d d f 
        . c f f f f f . . f c f f f f . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . b b b b c b c c . . . 
        . . . . b 1 d d d d d 1 c c . . 
        . . . b 1 1 1 d d 1 1 c b f . . 
        . . b c c c c c c c c b b c . . 
        . . c 2 2 2 2 2 2 e c b c f . . 
        . . b 1 2 2 2 2 1 2 f b c f . . 
        . . b 2 1 2 2 1 2 e f b c f . . 
        . . c 2 2 2 2 2 2 e f c c f . . 
        . . c e 2 e e e e e f c f . . . 
        . . c c c f f f f f f f . . . . 
        . . . . . c f c f f f . . . . . 
        . . . . . c f c f f f . . . . . 
        . c b b b f f f f c b b b f f . 
        c d d d f 4 c 5 c d d d f c c f 
        c b b b f c a b c b b b f c b f 
        c d d d f b b b f d d d f b d f 
        f b b b c f f f c b b b c d d f 
        . c f f f f f . . f c f f f f . 
        `],
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . c c b c b b b b . . . . . 
        . . c c 1 d d d d d 1 b . . . . 
        . . f b c 1 1 d d 1 1 1 b . . . 
        . . c b b c c c c c c c c b . . 
        . . f c b c e 2 2 2 2 2 2 c . . 
        . . f c b f 2 1 2 2 2 2 1 b . . 
        . . f c b f e 2 1 2 2 1 2 b . . 
        . . f c c f e 2 2 2 2 2 2 c . . 
        . . . f c f e e e e e 2 e c . . 
        . . . . f f f f f f f c c c . . 
        . . . . . f f f c f c . . . . . 
        . f f d d d c f f f f d d d c . 
        f c c c b b b c 4 c 4 f b b b c 
        f b c f d d d c b 9 c f d d d c 
        f d b f b b b f b b b f b b b c 
        f d d f d d d c f f f f d d d f 
        . f f f f c f . . f f f f f c . 
        `,img`
        . . . c c b c b b b b . . . . . 
        . . c c 1 d d d d d 1 b . . . . 
        . . f b c 1 1 d d 1 1 1 b . . . 
        . . c b b c c c c c c c c b . . 
        . . f c b c e 2 2 2 2 2 2 c . . 
        . . f c b f 2 2 2 2 2 2 2 b . . 
        . . f c b f e 2 2 2 2 2 2 b . . 
        . . f c c f e 2 2 2 2 2 2 c . . 
        . . . f c f e e e e e 2 e c . . 
        . . . . f f f f f f f c c c . . 
        . . . . . f f f c f c . . . . . 
        . f f b b b c f f f f b b b c . 
        f c c f d d d c 2 c 2 f d d d c 
        f b c f b b b c b a c f b b b c 
        f d b f d d d f b b b f d d d c 
        f d d c b b b c f f f c b b b f 
        . f f f f c f . . f f f f f c . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . c c b c b b b b . . . . . 
        . . c c 1 d d d d d 1 b . . . . 
        . . f b c 1 1 d d 1 1 1 b . . . 
        . . c b b c c c c c c c c b . . 
        . . f c b c e 2 2 2 2 2 2 c . . 
        . . f c b f 2 1 2 2 2 2 1 b . . 
        . . f c b f e 2 1 2 2 1 2 b . . 
        . . f c c f e 2 2 2 2 2 2 c . . 
        . . . f c f e e e e e 2 e c . . 
        . . . . f f f f f f f c c c . . 
        . . . . . f f f c f c . . . . . 
        . . . . . f f f c f c . . . . . 
        . f f b b b c f f f f b b b c . 
        f c c f d d d c 5 c 4 f d d d c 
        f b c f b b b c b a c f b b b c 
        f d b f d d d f b b b f d d d c 
        f d d c b b b c f f f c b b b f 
        . f f f f c f . . f f f f f c . 
        `],
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
}
function TriwalkerDamagedAnimation () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerWalkRightDamagedAni`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerWalkLeftDamagedAni`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerDamagedRightIdleAni`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`TriwalkerLeftDamagedIdleAni`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
}
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Enemy, function (sprite, otherSprite) {
    EnemyOverlap(sprite, otherSprite)
})
function CreateCustomDifficultyVariables () {
    EnemySpawnFrequency = 1
    EnemyInvincibility = 1
    EnemySpawnRate = 10000
    EnemyDropChance = 5
    BossLife = 70
    EnemySize = 10
    EnemyLife = 10
}
function Unpause () {
    controller.moveSprite(Robot, PlayerSpeed, PlayerSpeed)
    Upgrading = false
    ItemDropBool = false
    Pause = 0
    PlayerLoading = 1
    lantern.stopLanternEffect()
    lantern.startLanternEffect(Robot)
    lantern.setLightBandWidth(20)
    if (ExpBacklog >= 100) {
        ExpBacklog += -100
        ExpBar.value += 100
    } else {
        ExpBar.value += ExpBacklog
        ExpBacklog = 0
    }
    if (!(Menuing)) {
        timer.after(2000, function () {
            Invincibility = 1
        })
    } else {
        Invincibility = 1
        Menuing = false
    }
}
function CreateMediumDifficultyVariables () {
    EnemySpawnFrequency = 2
    EnemyInvincibility = 1
    EnemySpawnRate = 10000
    EnemyDropChance = 5
    BossLife = 70
    EnemySize = 10
    EnemyLife = 10
}
sprites.onOverlap(SpriteKind.BossEnemy, SpriteKind.BossEnemy, function (sprite, otherSprite) {
    EnemyOverlap(sprite, otherSprite)
})
function CreateBoss () {
    EnemyChoice = randint(0, 3)
    Boss = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.BossEnemy)
}
function OtherSprites () {
    EnemyDropList = [assets.image`PlatingDrop`, assets.image`UpgradeBoxSprite`]
    BossImageList = [
    assets.image`BigBoss`,
    assets.image`MinisBoss`,
    assets.image`PosessedRobot`,
    assets.image`SlimyBoss`
    ]
}
function FlyerSelected () {
    MenuCharacterSelectText.onSelectionChanged(function (selection, selectedIndex) {
        if (selection == "Flyer") {
            MenuSelected()
        } else {
            MenuUnselected()
        }
    })
}
function MenuSelected () {
    MenuCharacterSelectIcons.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 6)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 6)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Foreground, 15)
}
function CreateEasyDifficultyVariables () {
    EnemySpawnFrequency = 1
    EnemyInvincibility = 1
    EnemySpawnRate = 15000
    EnemyDropChance = 7.5
    BossLife = 40
    EnemySize = 5
    EnemyLife = 5
}
function Shoot (AngleStart: number, Direction: number, BulletNum: number, Spread: number, Projectile: Image, Type: boolean) {
    Angle = AngleStart - BulletSpread
    if (GameOver == 0) {
        if (game.runtime() - FiringCooldown2 >= FiringCooldown && PlayerLoading == 1) {
            for (let index = 0; index < BulletNum; index++) {
                Angle += Spread * 2 / (BulletNum + 1)
                projectile = darts.create(Projectile, SpriteKind.Projectile, Robot.x, Robot.y)
                projectile.pow = 150
                projectile.angle = Angle
                sprites.setDataNumber(projectile, "Direction", Direction)
                scaling.scaleByPercent(projectile, BulletSize, ScaleDirection.Uniformly, ScaleAnchor.Middle)
                FiringCooldown2 = game.runtime()
                if (Type) {
                    CreateProjectiles()
                }
                projectile.throwDart()
            }
        }
    }
}
controller.player2.onButtonEvent(ControllerButton.Up, ControllerButtonEvent.Pressed, function () {
    if (!(AbilityRampage)) {
        Shoot(90, 1, BulletAmount, BulletSpread, assets.image`ProjectileEmpty`, true)
    }
})
function MenuUnselected () {
    MenuCharacterSelectIcons.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 11)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 11)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Foreground, 1)
}
function OpenCharacterMenu () {
    MenuCharacterSelectIcons = miniMenu.createMenu(
    miniMenu.createMenuItem("Rover", assets.image`RobotIcon`),
    miniMenu.createMenuItem("Triwalker", assets.image`TriwalkerIcon`),
    miniMenu.createMenuItem("Flyer", assets.image`FlyerIcon`),
    miniMenu.createMenuItem("Exit", assets.image`ExitIcon1`)
    )
    MenuCharacterSelectIcons.setMenuStyleProperty(miniMenu.MenuStyleProperty.ScrollIndicatorColor, 1)
    MenuCharacterSelectIcons.setPosition(66, 80)
    MenuCharacterSelectIcons.setMenuStyleProperty(miniMenu.MenuStyleProperty.Rows, 1)
    MenuCharacterSelectIcons.setMenuStyleProperty(miniMenu.MenuStyleProperty.Columns, 1)
    MenuCharacterSelectIcons.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.IconOnly, 11)
    MenuCharacterSelectIcons.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 11)
    MenuCharacterSelectIcons.setFrame(assets.image`Border3`)
    MenuCharacterSelectText = miniMenu.createMenu(
    miniMenu.createMenuItem("Rover"),
    miniMenu.createMenuItem("Triwalker"),
    miniMenu.createMenuItem("Flyer"),
    miniMenu.createMenuItem("Exit?")
    )
    MenuCharacterSelectText.setPosition(44, 63)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 11)
    MenuCharacterSelectText.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, 1)
    MenuCharacterSelectText.setMenuStyleProperty(miniMenu.MenuStyleProperty.ScrollSpeed, 10)
    MenuCharacterSelectText.setMenuStyleProperty(miniMenu.MenuStyleProperty.Rows, 1)
    MenuCharacterSelectText.setMenuStyleProperty(miniMenu.MenuStyleProperty.Columns, 1)
    MenuCharacterSelectText.setDimensions(75, 20)
    MenuCharacterSelectText.setFrame(assets.image`Border0`)
    // Selection stays after game reset
    if (blockSettings.exists("Character")) {
        if (blockSettings.readNumber("Character") == 0) {
            RoverSelected()
        } else if (blockSettings.readNumber("Character") == 1) {
            TriwalkerSelected()
        } else if (blockSettings.readNumber("Character") == 2) {
            FlyerSelected()
        } else {
        	
        }
    }
    MenuCharacterSelectText.onButtonPressed(controller.A, function (selection, selectedIndex) {
        CharacterSelected = true
        if (selection == "Rover") {
            MenuCharacterSelectText.sayText("Rover Selected", 2000, true)
            blockSettings.writeNumber("Character", 0)
            RoverSelected()
        } else if (selection == "Triwalker") {
            MenuCharacterSelectText.sayText("Triwalker Selected", 2000, true)
            blockSettings.writeNumber("Character", 1)
            TriwalkerSelected()
        } else if (selection == "Flyer") {
            MenuCharacterSelectText.sayText("Flyer Selected", 2000, true)
            blockSettings.writeNumber("Character", 2)
            FlyerSelected()
        } else if (selection == "Exit?") {
            MenuCharacterSelectIcons.close()
            MenuCharacterSelectText.close()
            OpenStartingMenu()
        }
    })
}
function FlyerAbilityAnimation () {
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 1 3 3 c . . . 
        . . . f c f 2 3 1 1 1 3 c . . . 
        . . . f c f 2 2 3 1 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 2 4 c f b c f . 
        f b b b f b f b 3 2 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . . 9 . . . . . . . . . 9 . 9 . 
        . 9 . . . . . . . . . 9 . . . . 
        9 . . . . . . . . . . . . 9 . . 
        `,img`
        . . . . . c c c b b b b . . . . 
        . . . . c c 1 d d d d 1 b . . . 
        . . . . f b c c c c c c c b . . 
        . . . . c b f 2 3 3 3 3 3 c . . 
        . . . . f c f 2 3 3 3 3 3 c . . 
        . . . . f c f 2 2 3 2 3 3 c . . 
        . . . . . f f f f f f c f c . . 
        . . . . . . c f c f f f . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 9 1 9 . f c c c c f . 9 9 1 9 
        9 . 9 . . . . . . . . . 9 1 9 . 
        1 9 . . . . . . . . 9 . 9 9 . . 
        9 . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . c c c b b b b . . . . 
        . . . . c c 1 d d d d 1 b . . . 
        . . . . f b c c c c c c c b . . 
        . . . . c b f 2 3 3 1 3 3 c . . 
        . . . . f c f 2 3 1 1 1 3 c . . 
        . . . . f c f 2 2 3 1 3 3 c . . 
        . . . . . f f f f f f c f c . . 
        . . . . . . c f c f f f . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . 9 . . . . . . . . . . . 9 . . 
        . . 9 . . . . . . . . . 9 . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 2 3 2 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        9 9 1 9 . f c c c c f . 9 1 9 9 
        9 1 9 . . . . . . . . . 9 9 1 . 
        . 9 . . . . . . . . 9 9 . 9 . . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 1 3 3 2 f b c . . . 
        . . . c 3 1 1 1 3 2 f c f . . . 
        . . . c 3 3 1 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 4 2 c f b f b c f . 
        f b b b f b 2 3 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . 9 . 9 . . . . . . . . . 9 . . 
        . . . . 9 . . . . . . . . . 9 . 
        . . 9 . . . . . . . . . . . . 9 
        `,img`
        . . . . b b b b c c c . . . . . 
        . . . b 1 d d d d 1 c c . . . . 
        . . b c c c c c c c b f . . . . 
        . . c 3 3 3 3 3 2 f b c . . . . 
        . . c 3 3 3 3 3 2 f c f . . . . 
        . . c 3 3 2 3 2 2 f c f . . . . 
        . . c f c f f f f f f . . . . . 
        . . . . f f f c f c . . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        9 1 9 9 . f c c c c f . 9 1 9 . 
        . 9 1 9 . . . . . . . . . 9 . 9 
        . . 9 9 . 9 . . . . . . . . 9 1 
        . . . . . . . . . . . . . . . 9 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . b b b b c c c . . . . . 
        . . . b 1 d d d d 1 c c . . . . 
        . . b c c c c c c c b f . . . . 
        . . c 3 3 1 3 3 2 f b c . . . . 
        . . c 3 1 1 1 3 2 f c f . . . . 
        . . c 3 3 1 3 2 2 f c f . . . . 
        . . c f c f f f f f f . . . . . 
        . . . . f f f c f c . . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . . 9 . . . . . . . . . . . 9 . 
        . . . 9 . . . . . . . . . 9 . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 3 3 3 2 f b c . . . 
        . . . c 3 3 3 3 3 2 f c f . . . 
        . . . c 3 3 2 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        9 9 1 9 . f c c c c f . 9 1 9 9 
        . 1 9 9 . . . . . . . . . 9 1 9 
        . . 9 . 9 9 . . . . . . . . 9 . 
        `],
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 2 3 2 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . . 9 . . . . . . . . . . . 9 . 
        . 9 . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . 9 . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 1 3 3 c . . . 
        . . . f c f 2 3 1 1 1 3 c . . . 
        . . . f c f 2 2 3 1 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        9 1 9 . . f c c c c f . 9 1 9 9 
        . 9 1 . . . . . . . . . . 9 1 . 
        9 . 9 . . . . . . . . . . . 9 . 
        `,img`
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 2 3 2 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . . . f f f f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 1 9 . . f c c c c f . . 1 9 . 
        . . 9 . 9 . . . . . . 9 . . 9 . 
        9 . . . . . . . . . . . . 9 . 9 
        `,img`
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 1 3 3 c . . . 
        . . . f c f 2 3 1 1 1 3 c . . . 
        . . . f c f 2 2 3 1 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . . 9 . . . . . . . . . . . 9 . 
        . 9 . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . 9 . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 3 3 3 3 3 c . . . 
        . . . f c f 2 2 3 2 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        9 1 9 . . f c c c c f . 9 1 9 9 
        . 9 1 . . . . . . . . . . 9 1 . 
        9 . 9 . . . . . . . . . . . 9 . 
        `,img`
        . . . . c c c b b b b . . . . . 
        . . . c c 1 d d d d 1 b . . . . 
        . . . f b c c c c c c c b . . . 
        . . . c b f 2 3 3 1 3 3 c . . . 
        . . . f c f 2 3 1 1 1 3 c . . . 
        . . . f c f 2 2 3 1 3 3 c . . . 
        . . . . f f f f f f c f c . . . 
        . . . . . c f c f f f . . . . . 
        . . . . . f f f f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f b f c 3 2 c f b c f . 
        f b b b f b f b 4 3 b f b b b f 
        f 1 1 c f b f b b b b f c 1 1 f 
        . 1 9 . . f c c c c f . . 1 9 . 
        . . 9 . 9 . . . . . . 9 . . 9 . 
        9 . . . . . . . . . . . . 9 . 9 
        `],
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    [img`
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 3 3 3 2 f b c . . . 
        . . . c 3 3 3 3 3 2 f c f . . . 
        . . . c 3 3 2 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . 9 . . . . . . . . . . . 9 . . 
        . . . . . . . . . . . . . . 9 . 
        . . 9 . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 1 3 3 2 f b c . . . 
        . . . c 3 1 1 1 3 2 f c f . . . 
        . . . c 3 3 1 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        9 9 1 9 . f c c c c f . . 9 1 9 
        . 1 9 . . . . . . . . . . 1 9 . 
        . 9 . . . . . . . . . . . 9 . 9 
        `,img`
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 3 3 3 2 f b c . . . 
        . . . c 3 3 3 3 3 2 f c f . . . 
        . . . c 3 3 2 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . . . f f f f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 1 . . f c c c c f . . 9 1 . 
        . 9 . . 9 . . . . . . 9 . 9 . . 
        9 . 9 . . . . . . . . . . . . 9 
        `,img`
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 1 3 3 2 f b c . . . 
        . . . c 3 1 1 1 3 2 f c f . . . 
        . . . c 3 3 1 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 9 . . f c c c c f . . 9 9 . 
        . 9 . . . . . . . . . . . 9 . . 
        . . . . . . . . . . . . . . 9 . 
        . . 9 . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 3 3 3 2 f b c . . . 
        . . . c 3 3 3 3 3 2 f c f . . . 
        . . . c 3 3 2 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        9 9 1 9 . f c c c c f . . 9 1 9 
        . 1 9 . . . . . . . . . . 1 9 . 
        . 9 . . . . . . . . . . . 9 . 9 
        `,img`
        . . . . . b b b b c c c . . . . 
        . . . . b 1 d d d d 1 c c . . . 
        . . . b c c c c c c c b f . . . 
        . . . c 3 3 1 3 3 2 f b c . . . 
        . . . c 3 1 1 1 3 2 f c f . . . 
        . . . c 3 3 1 3 2 2 f c f . . . 
        . . . c f c f f f f f f . . . . 
        . . . . . f f f c f c . . . . . 
        . . . . . f f f f f f . . . . . 
        . . . c c f f f f f f c c . . . 
        . f c b f c 2 3 c f b f b c f . 
        f b b b f b 3 4 b f b f b b b f 
        f 1 1 c f b b b b f b f c 1 1 f 
        . 9 1 . . f c c c c f . . 9 1 . 
        . 9 . . 9 . . . . . . 9 . 9 . . 
        9 . 9 . . . . . . . . . . . . 9 
        `],
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
}
function LoadInitialGame () {
    color.startFade(color.originalPalette, color.Black, 3000)
    color.startFade(color.Black, color.originalPalette, 3000)
    PlayerLoading = 0
    Start = 1
    StartGame()
    CreateVariables()
    scroller.scrollBackgroundWithCamera(scroller.CameraScrollMode.BothDirections)
    scroller.setLayerImage(scroller.BackgroundLayer.Layer0, assets.image`GrassFloor`)
    lantern.setBreathingEnabled(false)
    timer.background(function () {
        for (let index = 0; index < 6; index++) {
            lantern.startLanternEffect(Robot)
            LightBandWidth += 3
            lantern.setLightBandWidth(LightBandWidth)
            pause(600)
        }
    })
    animation.runImageAnimation(
    Ability1,
    [img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c b 6 6 6 6 6 7 7 6 6 6 6 6 b c 
        b b 6 6 6 6 6 7 7 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 7 7 6 6 6 6 6 c c 
        c b 6 6 6 6 7 7 7 7 6 6 6 6 b c 
        b b 6 6 6 6 7 7 7 7 6 6 6 6 c c 
        c c 6 6 6 6 6 7 7 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 7 7 7 7 6 6 6 6 b c 
        d b 6 6 6 7 7 7 7 7 7 6 6 6 b c 
        b b 6 6 7 7 7 7 7 7 7 7 6 6 c c 
        c b 6 6 7 7 7 7 7 7 7 7 6 6 b c 
        b b 6 6 7 7 7 7 7 7 7 7 6 6 c c 
        c c 6 6 7 7 7 7 7 7 7 7 6 6 c c 
        c c 6 6 6 7 7 7 7 7 7 6 6 6 c c 
        b c 6 6 6 6 7 7 7 7 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 7 7 7 7 7 7 7 7 7 b b c 
        d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
        d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
        d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
        b b 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        c b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
        b b 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        c c 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        c c 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        b c 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        c c 7 7 7 7 7 7 7 7 7 7 7 7 c c 
        c c c 7 7 7 7 7 7 7 7 7 7 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `],
    600,
    false
    )
    if (blockSettings.readNumber("Character") == 0) {
        animation.runImageAnimation(
        Robot,
        assets.animation`LoadUp`,
        600,
        false
        )
    } else if (blockSettings.readNumber("Character") == 1) {
        animation.runImageAnimation(
        Robot,
        assets.animation`TriwalkerLoadupAnimation`,
        600,
        false
        )
    } else if (blockSettings.readNumber("Character") == 2) {
        animation.runImageAnimation(
        Robot,
        assets.animation`FlyerLoadupAnimation`,
        600,
        false
        )
    } else {
    	
    }
    pause(3000)
    music.beamUp.play()
    if (blockSettings.readNumber("Character") == 0) {
        animation.runImageAnimation(
        Robot,
        assets.animation`RobotReady`,
        100,
        true
        )
    } else if (blockSettings.readNumber("Character") == 1) {
        animation.runImageAnimation(
        Robot,
        assets.animation`TriwalkerRightIdleAni`,
        100,
        true
        )
    } else if (blockSettings.readNumber("Character") == 2) {
        animation.runImageAnimation(
        Robot,
        assets.animation`FlyerIdleRightAnimation`,
        100,
        true
        )
    } else {
    	
    }
    animation.stopAnimation(animation.AnimationTypes.All, Robot)
    controller.moveSprite(Robot, 100, 100)
    PlayerLoading = 1
}
controller.player2.onButtonEvent(ControllerButton.Right, ControllerButtonEvent.Pressed, function () {
    if (!(AbilityRampage)) {
        Shoot(0, 4, BulletAmount, BulletSpread, assets.image`ProjectileEmpty`, true)
    }
})
function PauseAndMakeUpgrade () {
    PauseGame()
    CreateUpgradeMenu()
    Invincibility = 0
    Upgrading = true
}
function RobotAnimations () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`MoveRight`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`MoveLeft0`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`LeftReady`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`RightReady`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.ItemDrop, function (sprite, otherSprite) {
    otherSprite.destroy()
    if (sprites.readDataNumber(otherSprite, "ItemDrop") == 0) {
        info.changeLifeBy(1)
        sprite.sayText("Life increased to " + info.life(), 2000, true)
    } else if (sprites.readDataNumber(otherSprite, "ItemDrop") == 1) {
        if (!(Upgrading)) {
            ExpBar.value += 100
        } else if (Upgrading) {
            ExpBacklog += 100
        }
        ItemDropBool = true
    } else {
    	
    }
})
function CreateVariables () {
    UpgradeSpriteArrays()
    OtherSprites()
    NumberArrays()
    TextArrays()
    EnemyVariables()
    RobotVariables()
    BulletVariables()
    CoinValue = 50
    Invincibility = 1
    GameOver = 0
    Music = 1
    Pause = 0
    GracePeriod = true
    info.player2.setScore(0)
}
controller.combos.attachCombo("up + down", function () {
	
})
function FlyerDamagedAnimation () {
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerDamagedWalkRightAnimation`,
    100,
    characterAnimations.rule(Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerDamagedWalkLeftAnimation`,
    100,
    characterAnimations.rule(Predicate.FacingLeft)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerDamagedIdleRightAnimation`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
    )
    characterAnimations.loopFrames(
    Robot,
    assets.animation`FlyerDamagedIdleLeftAnimation`,
    100,
    characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
    )
}
function BulletVariables () {
    CritMultiplier = 2
    CritChance = 5
    BulletDamage = 10
    BulletPierce = 0
    BulletSpreadRequirement = 2
    BulletSpread = 10
    BulletAmount = 1
    BulletSize = 0
    FiringCooldown = 500
    FiringCooldown2 = 0
}
sprites.onDestroyed(SpriteKind.Enemy, function (sprite) {
    if (Math.percentChance(EnemyDropChance)) {
        Coin = sprites.create(assets.image`Coin1`, SpriteKind.Food)
        Coin.z = -1
        Coin.setPosition(sprite.x, sprite.y)
        EnemyDropChoice = randint(0, 1)
        EnemyItemDrop = sprites.create(EnemyDropList[EnemyDropChoice], SpriteKind.ItemDrop)
        sprites.setDataNumber(EnemyItemDrop, "ItemDrop", EnemyDropChoice)
        EnemyItemDrop.setPosition(sprite.x + randint(-10, 10), sprite.y + randint(-10, 10))
        EnemyItemDrop.z = -2
    } else {
        Coin = sprites.create(assets.image`Coin1`, SpriteKind.Food)
        Coin.z = -1
        Coin.setPosition(sprite.x, sprite.y)
    }
})
sprites.onOverlap(SpriteKind.Cursor, SpriteKind.Skip, function (sprite, otherSprite) {
    sprite.sayText("Skip Upgrade?", 500, false)
    if (controller.A.isPressed()) {
        Unpause()
        sprites.destroyAllSpritesOfKind(SpriteKind.Cursor, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBox, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Border, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBackground, effects.disintegrate, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Skip, effects.disintegrate, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Reroll, effects.disintegrate, 200)
        pause(1500)
    }
})
function OpenStartingMenu () {
    MenuStartGame = miniMenu.createMenu(
    miniMenu.createMenuItem("Start Game"),
    miniMenu.createMenuItem("Character Select"),
    miniMenu.createMenuItem("Difficulty"),
    miniMenu.createMenuItem("Controls"),
    miniMenu.createMenuItem("Settings")
    )
    MenuStartGame.setMenuStyleProperty(miniMenu.MenuStyleProperty.ScrollIndicatorColor, 1)
    MenuStartGame.setFrame(assets.image`Border`)
    MenuStartGame.setMenuStyleProperty(miniMenu.MenuStyleProperty.Height, 42)
    MenuStartGame.setMenuStyleProperty(miniMenu.MenuStyleProperty.Width, 120)
    MenuStartGame.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.Background, 11)
    MenuStartGame.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Foreground, 1)
    MenuStartGame.setPosition(26, 73)
    MenuStartGame.z = 1
    MenuStartGame.onButtonPressed(controller.A, function (selection, selectedIndex) {
        MenuStartGame.close()
        if (selection == "Start Game") {
            if (!(blockSettings.exists("Character")) && !(blockSettings.exists("Difficulty"))) {
                game.splash("Select a character", "and the difficulty!")
                OpenStartingMenu()
            } else if (!(blockSettings.exists("Character"))) {
                game.splash("Select a character")
                OpenStartingMenu()
            } else if (!(blockSettings.exists("Difficulty"))) {
                game.splash("Select a difficulty!")
                OpenStartingMenu()
            } else {
                LoadInitialGame()
            }
        } else if (selection == "Character Select") {
            OpenCharacterMenu()
        } else if (selection == "Controls") {
            game.splash("Use WASD or Arrow", "keys to move")
            game.splash("Use Player 2 controls", "(IJKL) to shoot")
            game.splash("Press B", "to use ability")
            game.splash("Press Menu to", "open statistics")
            OpenStartingMenu()
        } else if (selection == "Difficulty") {
            OpenDifficultyMenu()
        } else if (selection == "Settings") {
            if (game.ask("Reset Game Settings?")) {
                color.startFade(color.Black, color.originalPalette, 1000)
                blockSettings.clear()
                OpenStartingMenu()
            } else {
                OpenStartingMenu()
            }
        } else {
        	
        }
    })
}
function CreateExitMenu () {
    MenuExit = miniMenu.createMenu(
    miniMenu.createMenuItem("Exit", assets.image`ExitIconSmol`)
    )
    MenuExit.setFrame(assets.image`SmolBorder`)
    MenuExit.setPosition(123, 81)
    MenuExit.z = 2
    MenuExit.setButtonEventsEnabled(false)
    MenuExit.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.IconOnly, 1)
    MenuExit.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.Background, 11)
}
function OpenDifficultyMenu () {
    DifficultyMenuing = true
    if (blockSettings.exists("Difficulty")) {
        if (blockSettings.readNumber("Difficulty") == 1) {
            MenuDifficulty = miniMenu.createMenu(
            miniMenu.createMenuItem("Easy", assets.image`EasyDifficultyIconSelected`),
            miniMenu.createMenuItem("Medium", assets.image`Enemy2`),
            miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
            miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
            )
        } else if (blockSettings.readNumber("Difficulty") == 2) {
            MenuDifficulty = miniMenu.createMenu(
            miniMenu.createMenuItem("Easy", assets.image`SmallEnemy3`),
            miniMenu.createMenuItem("Medium", assets.image`MediumDifficultyIconSelected`),
            miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
            miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
            )
        } else if (blockSettings.readNumber("Difficulty") == 3) {
            MenuDifficulty = miniMenu.createMenu(
            miniMenu.createMenuItem("Easy", assets.image`SmallEnemy4`),
            miniMenu.createMenuItem("Medium", assets.image`Enemy0`),
            miniMenu.createMenuItem("Hard", assets.image`HardDifficultyIconSelected`),
            miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
            )
        } else if (blockSettings.readNumber("Difficulty") == 4) {
            MenuDifficulty = miniMenu.createMenu(
            miniMenu.createMenuItem("Easy", assets.image`SmallEnemy1`),
            miniMenu.createMenuItem("Medium", assets.image`Enemy1`),
            miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
            miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIconSelected`)
            )
        }
    } else {
        MenuDifficulty = miniMenu.createMenu(
        miniMenu.createMenuItem("Easy", assets.image`SmallEnemy`),
        miniMenu.createMenuItem("Medium", assets.image`Enemy2`),
        miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
        miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
        )
    }
    CreateExitMenu()
    CreateDifficultyMenu()
}
function CreateHardDifficultyVariables () {
    EnemySpawnFrequency = 3
    EnemyInvincibility = 1
    EnemySpawnRate = 7500
    EnemyDropChance = 1
    BossLife = 200
    EnemySize = 15
    EnemyLife = 15
}
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    if (Pause == 0 && Start == 1) {
        PauseGame()
        myMenu = miniMenu.createMenuFromArray([
        miniMenu.createMenuItem("Speed: " + convertToText(PlayerSpeed), assets.image`ChangeGear0`),
        miniMenu.createMenuItem("Fire Rate: " + convertToText(Math.round(FiringCooldown / 1000)), assets.image`Coolant0`),
        miniMenu.createMenuItem("Pickup Range: " + convertToText(Math.round(RangeSize)), assets.image`Magnet0`),
        miniMenu.createMenuItem("Bullet Size: " + convertToText(Math.round(BulletSize)), assets.image`Fuel0`),
        miniMenu.createMenuItem("Bullet Damage: " + convertToText(BulletDamage), assets.image`BulletDamageUpgrade0`),
        miniMenu.createMenuItem("Bullet Count: " + convertToText(BulletAmount), assets.image`BulletAmountUpgrade0`),
        miniMenu.createMenuItem("Bullet Pierce: " + convertToText(BulletPierce), assets.image`BulletPierceUpgrade0`),
        miniMenu.createMenuItem("Crit Chance: " + convertToText(CritChance), assets.image`CritChanceUpgrade0`),
        miniMenu.createMenuItem("Crit Multiplier: " + convertToText(CritMultiplier * 100), assets.image`CritMultiplierUpgrade0`),
        miniMenu.createMenuItem("Drop Chance: " + convertToText(EnemyDropChance), assets.image`DropChanceUpgrade0`),
        miniMenu.createMenuItem("Max life: " + convertToText(MaxLife), assets.image`CPU0`),
        miniMenu.createMenuItem("Life: " + convertToText(info.life()), assets.image`Plating0`),
        miniMenu.createMenuItem("Exit?", assets.image`ExitIconRegular`)
        ])
        myMenu.setPosition(Robot.x - 58, Robot.y - 36)
        myMenu.z = 3000
        myMenu.setStyleProperty(miniMenu.StyleKind.All, miniMenu.StyleProperty.IconOnly, 1)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Width, 117)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Height, 88)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.BackgroundColor, 1)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Columns, 5)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Rows, 3)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.BorderColor, 12)
        myMenu.setFrame(assets.image`Border3`)
        myMenu.setMenuStyleProperty(miniMenu.MenuStyleProperty.Border, 1)
        myMenu.setStyleProperty(miniMenu.StyleKind.DefaultAndSelected, miniMenu.StyleProperty.IconTextSpacing, 0)
        myMenu.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.Background, 6)
        myMenu.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Border, miniMenu.createBorderBox(
        0,
        0,
        0,
        2
        ))
        myMenu.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.BorderColor, 12)
        myMenu.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Background, 1)
        myMenu.setStyleProperty(miniMenu.StyleKind.Selected, miniMenu.StyleProperty.BorderColor, 12)
        myMenu.onSelectionChanged(function (selection, selectedIndex) {
            myMenu.setTitle(selection)
        })
        myMenu.onButtonPressed(controller.A, function (selection, selectedIndex) {
            if (selection == "Exit?") {
                Menuing = true
                myMenu.close()
                Unpause()
            }
        })
    }
})
info.onLifeZero(function () {
    GameOver = 1
    controller.moveSprite(Robot, 0, 0)
    DeathMessageTextSprite = textsprite.create("You Died", 11, 4)
    DeathMessageTextSprite.setKind(SpriteKind.UIBorder)
    sprites.destroyAllSpritesOfKind(SpriteKind.Abilities, effects.disintegrate, 1000)
    DeathMessageTextSprite.z = 2000
    DeathMessageTextSprite.setOutline(1, 2)
    DeathMessageTextSprite.setBorder(1, 12, 1)
    DeathMessageTextSprite.setIcon(assets.image`RobotSad`)
    DeathMessageTextSprite.setPosition(Robot.x, Robot.y)
    timer.after(3000, function () {
        if (blockSettings.readNumber("Difficulty") == 1) {
            if (!(blockSettings.exists("Easy Difficulty"))) {
                blockSettings.writeNumber("Easy Difficulty", info.player2.score())
            } else if (info.player2.score() >= blockSettings.readNumber("Easy Difficulty")) {
                blockSettings.writeNumber("Easy Difficulty", info.player2.score())
            } else if (info.player2.score() < blockSettings.readNumber("Easy Difficulty")) {
                blockSettings.writeNumber("Easy Difficulty", blockSettings.readNumber("Easy Difficulty"))
            }
            textSprite = textsprite.create("Score:" + info.player2.score() + " High Score:" + blockSettings.readNumber("Easy Difficulty"), 0, 4)
        } else if (blockSettings.readNumber("Difficulty") == 2) {
            if (!(blockSettings.exists("Medium Difficulty"))) {
                blockSettings.writeNumber("Medium Difficulty", info.player2.score())
            } else if (info.player2.score() >= blockSettings.readNumber("Medium Difficulty")) {
                blockSettings.writeNumber("Medium Difficulty", info.player2.score())
            } else if (info.player2.score() < blockSettings.readNumber("Medium Difficulty")) {
                blockSettings.writeNumber("Medium Difficulty", blockSettings.readNumber("Medium Difficulty"))
            }
            textSprite = textsprite.create("Score:" + info.player2.score() + " High Score:" + blockSettings.readNumber("Medium Difficulty"), 0, 4)
        } else if (blockSettings.readNumber("Difficulty") == 3) {
            if (!(blockSettings.exists("Hard Difficulty"))) {
                blockSettings.writeNumber("Hard Difficulty", info.player2.score())
            } else if (info.player2.score() >= blockSettings.readNumber("Hard Difficulty")) {
                blockSettings.writeNumber("Hard Difficulty", info.player2.score())
            } else if (info.player2.score() < blockSettings.readNumber("Hard Difficulty")) {
                blockSettings.writeNumber("Hard Difficulty", blockSettings.readNumber("Hard Difficulty"))
            }
            textSprite = textsprite.create("Score:" + info.player2.score() + " High Score:" + blockSettings.readNumber("Hard Difficulty"), 0, 4)
        } else if (blockSettings.readNumber("Difficulty") == 4) {
            if (!(blockSettings.exists("Custom Difficulty"))) {
                blockSettings.writeNumber("Custom Difficulty", info.player2.score())
            } else if (info.player2.score() >= blockSettings.readNumber("Custom Difficulty")) {
                blockSettings.writeNumber("Custom Difficulty", info.player2.score())
            } else if (info.player2.score() < blockSettings.readNumber("Custom Difficulty")) {
                blockSettings.writeNumber("Custom Difficulty", blockSettings.readNumber("Custom Difficulty"))
            }
            textSprite = textsprite.create("Score:" + info.player2.score() + " High Score:" + blockSettings.readNumber("Custom Difficulty"), 0, 4)
        }
        DeathMessageTextSprite.destroy(effects.disintegrate, 500)
        textSprite.setOutline(1, 2)
        textSprite.setBorder(1, 12, 0)
        TextSpriteReset = textsprite.create("Press A to try again", 0, 4)
        TextSpriteReset.setOutline(1, 2)
        TextSpriteReset.setBorder(1, 12, 0)
        DeathMessageTextSprite = textsprite.create("The horde engulfs you", 0, 4)
        DeathMessageTextSprite.setOutline(1, 2)
        DeathMessageTextSprite.setBorder(1, 12, 0)
        textSprite.setIcon(assets.image`DeathMessageIcon1`)
        if (blockSettings.readNumber("Difficulty") == 1) {
            DeathMessageTextSprite.setIcon(assets.image`SmallEnemy3`)
        } else if (blockSettings.readNumber("Difficulty") == 2) {
            DeathMessageTextSprite.setIcon(assets.image`DeathMessageIcon2`)
        } else if (blockSettings.readNumber("Difficulty") == 3) {
            DeathMessageTextSprite.setIcon(assets.image`MinisBoss`)
        } else if (blockSettings.readNumber("Difficulty") == 4) {
            DeathMessageTextSprite.setIcon(assets.image`CustomDifficultyIcon`)
        }
        TextSpriteReset.setIcon(assets.image`DeathMessageIcon3`)
        textSprite.setPosition(Robot.x, Robot.y - 21)
        TextSpriteReset.setPosition(Robot.x, Robot.y + 20)
        DeathMessageTextSprite.setPosition(Robot.x, Robot.y)
        TextSpriteReset.z = 2000
        DeathMessageTextSprite.z = 2000
        textSprite.z = 2000
    })
})
controller.player2.onButtonEvent(ControllerButton.Left, ControllerButtonEvent.Pressed, function () {
    if (!(AbilityRampage)) {
        Shoot(180, 3, BulletAmount, BulletSpread, assets.image`ProjectileEmpty`, true)
    }
})
function CreateMousePointer () {
    MousePointer = sprites.create(assets.image`Mousepointer`, SpriteKind.Cursor)
    MousePointer.z = 100
    MousePointer.setPosition(Robot.x, Robot.y + 20)
    MousePointer.setStayInScreen(true)
    controller.moveSprite(MousePointer, 100, 100)
    if (ItemDropBool) {
        MousePointer.sayText("Upgrade Box recieved!", 1000, true)
    }
}
function CreateUpgrade () {
    UpgradeChoice = randint(0, 11)
    RarityChoice = randint(0, 4)
    Upgrade1 = sprites.create(UpgradeList[UpgradeChoice], SpriteKind.UpgradeBox)
    animation.runImageAnimation(
    Upgrade1,
    UpgradeAnimations[UpgradeChoice],
    100,
    true
    )
    Rarity = sprites.create(RarityList[RarityChoice], SpriteKind.Border)
    sprites.setDataString(Upgrade1, "Rarity", RarityTextList[RarityChoice])
    sprites.setDataString(Upgrade1, "Upgrade", UpgradeTextList[UpgradeChoice])
    sprites.setDataString(Upgrade1, "UpgradeInfo", BetterUpgradeTextList[UpgradeChoice])
    sprites.setDataNumber(Upgrade1, "RarityInfo", RarityPercentInfoList[RarityChoice])
    sprites.setDataNumber(Upgrade1, "RarityDigit", RarityDigitList[RarityChoice])
    sprites.setDataNumber(Upgrade1, "UpgradeNum", UpgradeChoice)
    Upgrade1.z = 50
    Rarity.z = 50
}
// Remember to unpause!
function PauseGame () {
    PlayerLoading = 0
    Pause = 1
    controller.moveSprite(Robot, 0, 0)
}
sprites.onOverlap(SpriteKind.BossEnemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    if (sprites.readDataNumber(otherSprite, "ProjectileStrength") == 0) {
        otherSprite.destroy()
    }
    if (!(sprites.readDataBoolean(sprite, "Invincibility"))) {
        sprites.setDataBoolean(sprite, "Invincibility", true)
        if (Math.percentChance(CritChance)) {
            sprites.changeDataNumberBy(sprite, "EnemyLife", BulletDamage * -1 * CritMultiplier)
            CreateCritDamageNumbers(otherSprite)
        } else {
            sprites.changeDataNumberBy(sprite, "EnemyLife", BulletDamage * -1)
            CreateDamageNumbers(otherSprite)
        }
        if (sprites.readDataNumber(otherSprite, "ProjectileStrength") == 0) {
            otherSprite.destroy()
        } else {
            sprites.changeDataNumberBy(otherSprite, "ProjectileStrength", -1)
        }
        if (sprites.readDataNumber(sprite, "EnemyLife") <= 0) {
            sprite.destroy(effects.ashes, 500)
        } else {
            sprite.setVelocity(otherSprite.vx * randint(-1.5, -1), otherSprite.vy * randint(-1.5, -1))
            if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
                animation.runImageAnimation(
                sprite,
                assets.animation`BigBossHurt`,
                50,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
                animation.runImageAnimation(
                sprite,
                assets.animation`MinisHurt`,
                100,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 2) {
                animation.runImageAnimation(
                sprite,
                assets.animation`ScreenBossHurt`,
                100,
                true
                )
            } else {
                animation.runImageAnimation(
                sprite,
                [img`
                    ........................................
                    ........................................
                    ........................................
                    ........................................
                    ........................................
                    ........11c.............................
                    ........11fc.ccffffff........ccf........
                    ......1....fcfffffc2cf......cfffc.......
                    .....111....ffff2cccccfffffffff..c......
                    .....11.......fffccccffccfffff...11.....
                    ......c...cfffccffffcc2c2cff.....11.....
                    ......c.ccfffc2cccfffcccccf.............
                    .......cff..fccc2ccccffcccfff...........
                    .............ffcccc2c2cfffffcff.........
                    ...........fffffffccccccff2c2ffc........
                    .........fffffcccfffcccfffcccfffc.......
                    .......ffcccfccc22fffffffcccfffffc......
                    ......ff2c2cffcc22cffffcffcc...fff......
                    ......ffccccfffcccc2c2ccfffccff..cc.....
                    .....ffffcccc2ffccccccccccffffff..c.....
                    .....fffcffcccc2fcccccc22cffc2cff.11....
                    .....ffc.ffcccccffffccf22cccccccf.11....
                    .....fcc.ffccccccffcfffcccc2ccccf.......
                    ......fcff11cffcc2cc2cfccfccccffc11.....
                    ........cc11cfffccccccffffccfff.c11.....
                    ........ffffffffcccccfffffccf.c.c.c.....
                    ........fffccffffcfffffffffcffcc.cf.....
                    .......ffcc.fcfffcfffffcccccffffcf......
                    .......fc...f.fccffccfcc.fcffffff.......
                    .......fc...f.c.fccffcfc.f..ff.c........
                    ........f..11...f.ffff.f.f..fcf.........
                    .........cc11f..f.fff..f.c.c..c.........
                    .............f..c.ff...f..c.............
                    .............c.c...f...f................
                    ..............c....ff.f.................
                    .....................c..................
                    ........................................
                    ........................................
                    ........................................
                    ........................................
                    `],
                100,
                true
                )
            }
            pause(200)
            sprites.setDataBoolean(sprite, "Invincibility", false)
            animation.stopAnimation(animation.AnimationTypes.All, sprite)
            if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
                animation.runImageAnimation(
                sprite,
                assets.animation`BigBossMove`,
                100,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
                animation.runImageAnimation(
                sprite,
                assets.animation`MinisMove`,
                100,
                true
                )
            } else if (sprites.readDataNumber(sprite, "EnemyType") == 2) {
                animation.runImageAnimation(
                sprite,
                assets.animation`ScreenBossMove`,
                100,
                true
                )
            } else {
                animation.runImageAnimation(
                sprite,
                assets.animation`SlimyBossMove`,
                100,
                true
                )
            }
        }
    } else {
    	
    }
})
function ShowUpgrade (mySprite: Sprite) {
    if (controller.A.isPressed()) {
        if (sprites.readDataNumber(mySprite, "UpgradeNum") <= 3) {
            Robot.sayText("" + sprites.readDataString(mySprite, "UpgradeInfo") + " increased by " + sprites.readDataString(mySprite, "Rarity") + "!", 5000, true)
        } else {
            Robot.sayText("" + sprites.readDataString(mySprite, "UpgradeInfo") + " increased by " + sprites.readDataString(mySprite, "RarityDigit") + "!", 5000, true)
        }
        music.powerUp.play()
        if (sprites.readDataNumber(mySprite, "UpgradeNum") == 0) {
            PlayerSpeed = PlayerSpeed * sprites.readDataNumber(mySprite, "RarityInfo")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 1) {
            scaling.scaleByPercent(SmallRange, (sprites.readDataNumber(mySprite, "RarityInfo") - 1) * 100, ScaleDirection.Uniformly, ScaleAnchor.Middle)
            RangeSize += (sprites.readDataNumber(mySprite, "RarityInfo") - 1) * 100
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 2) {
            FiringCooldown = FiringCooldown / sprites.readDataNumber(mySprite, "RarityInfo")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 3) {
            BulletSize += (sprites.readDataNumber(mySprite, "RarityInfo") - 1) * 100
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 4) {
            info.changeLifeBy(sprites.readDataNumber(mySprite, "RarityDigit"))
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 5) {
            BulletAmount += sprites.readDataNumber(mySprite, "RarityDigit")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 6) {
            BulletPierce += sprites.readDataNumber(mySprite, "RarityDigit")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 7) {
            EnemyDropChance += sprites.readDataNumber(mySprite, "RarityDigit")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 8) {
            BulletDamage += sprites.readDataNumber(mySprite, "RarityDigit")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 9) {
            CritChance += sprites.readDataNumber(mySprite, "RarityDigit")
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 10) {
            CritMultiplier += sprites.readDataNumber(mySprite, "RarityDigit") - 1
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 11) {
            MaxLife += sprites.readDataNumber(mySprite, "RarityDigit")
        } else {
        	
        }
        Unpause()
        sprites.destroyAllSpritesOfKind(SpriteKind.Cursor, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBox, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Border, effects.ashes, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.UpgradeBackground, effects.disintegrate, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Skip, effects.disintegrate, 200)
        sprites.destroyAllSpritesOfKind(SpriteKind.Reroll, effects.disintegrate, 200)
        pause(1500)
    } else {
        if (sprites.readDataNumber(mySprite, "UpgradeNum") <= 3) {
            MousePointer.sayText("+" + sprites.readDataString(mySprite, "Rarity") + " " + sprites.readDataString(mySprite, "Upgrade") + "?", 500, false)
        } else if (sprites.readDataNumber(mySprite, "UpgradeNum") == 7) {
            MousePointer.sayText("+" + sprites.readDataString(mySprite, "RarityDigit") + "% " + sprites.readDataString(mySprite, "Upgrade") + "?", 500, false)
        } else {
            MousePointer.sayText("+" + sprites.readDataString(mySprite, "RarityDigit") + " " + sprites.readDataString(mySprite, "Upgrade") + "?", 500, false)
        }
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    otherSprite.destroy()
    info.player2.changeScoreBy(1)
    music.baDing.play()
    if (!(Upgrading)) {
        ExpBar.value += CoinValue
    } else if (Upgrading) {
        ExpBacklog += CoinValue
    }
})
function StartGame () {
    profilelife.setMaxLife(MaxLife)
    info.setLife(3)
    profilelife.setProfileImage(img`
        . . . . . . . . . . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . . . . . . . . . . 
        `)
    profilelife.setFilledLifeImage(img`
        . 1 . 1 . 
        1 2 1 2 1 
        1 2 2 2 1 
        . 1 2 1 . 
        . . 1 . . 
        `)
    profilelife.setEmptyLifeImage(img`
        . 1 . 1 . 
        1 c 1 c 1 
        1 c c c 1 
        . 1 c 1 . 
        . . 1 . . 
        `)
    profilelife.setBackgroundBorder(2, 1)
    Ability1 = sprites.create(img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `, SpriteKind.Abilities)
    Ability1.z = 99
    Ability2 = sprites.create(img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `, SpriteKind.Abilities)
    Ability2.z = 99
    Ability3 = sprites.create(img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        d b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c b 6 6 6 6 6 6 6 6 6 6 6 6 b c 
        b b 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        b c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `, SpriteKind.Abilities)
    Ability3.z = 99
    StatusBarBorder = sprites.create(assets.image`ExpBar`, SpriteKind.UIBorder)
    StatusBarBorder.z = 200
    CritDamageText = textsprite.create("CritX", 4, 1)
    CritDamageText.setMaxFontHeight(5)
    CritDamageText.setBorder(1, 1, 1)
    CritDamageText.setKind(SpriteKind.UIBorder)
    CritDamageText.z = 99
    Borderidk = sprites.create(assets.image`BorderFiller`, SpriteKind.UIBorder)
    Borderidk.z = 800
    CritChanceText = textsprite.create("Crit%", 7, 1)
    CritChanceText.setMaxFontHeight(5)
    CritChanceText.setBorder(1, 1, 1)
    CritChanceText.setKind(SpriteKind.UIBorder)
    CritChanceText.z = 99
    CritChanceText.setBorder(1, 1, 1)
    ScoreText = textsprite.create("Score", 8, 1)
    ScoreText.setMaxFontHeight(5)
    ScoreText.setBorder(1, 1, 1)
    ScoreText.setKind(SpriteKind.UIBorder)
    ScoreText.z = 99
    Robot = sprites.create(assets.image`RobotIcon`, SpriteKind.Player)
    Robot.z = 0
    SmallRange = sprites.create(assets.image`PickupRange`, SpriteKind.PickupRange)
    SmallRange.z = -10
    scene.cameraFollowSprite(Robot)
    ExpBar = statusbars.create(100, 4, StatusBarKind.Experience)
    ExpBar.setColor(7, 0, 0)
    ExpBar.setStatusBarFlag(StatusBarFlag.SmoothTransition, false)
    ExpBar.attachToSprite(Robot, -63, 0)
    ExpBar.value = 0
}
sprites.onCreated(SpriteKind.Enemy, function (sprite) {
    sprites.setDataNumber(sprite, "EnemyType", randint(0, 2))
    sprites.setDataBoolean(sprite, "Invincibility", false)
    sprite.z = 1
    sprites.setDataNumber(sprite, "EnemyLife", EnemyLife)
    if (sprites.readDataNumber(sprite, "EnemyType") == 0) {
        animation.runImageAnimation(
        sprite,
        assets.animation`EnemyMoveLeft`,
        100,
        true
        )
        scaling.scaleByPixels(sprite, randint(EnemySize - 10, EnemySize), ScaleDirection.Uniformly, ScaleAnchor.Middle)
    } else if (sprites.readDataNumber(sprite, "EnemyType") == 1) {
        animation.runImageAnimation(
        sprite,
        assets.animation`SmallEnemyMove`,
        120,
        true
        )
    } else {
        animation.runImageAnimation(
        sprite,
        assets.animation`BatEnemyMove`,
        70,
        true
        )
        scaling.scaleByPixels(sprite, randint(EnemySize - 10, EnemySize), ScaleDirection.Uniformly, ScaleAnchor.Middle)
    }
})
function NumberArrays () {
    RarityTextList = [
    "20%",
    "40%",
    "60%",
    "80%",
    "100%"
    ]
    RarityDigitList = [
    1,
    2,
    3,
    4,
    5
    ]
    RarityPercentInfoList = [
    1.2,
    1.4,
    1.6,
    1.8,
    2
    ]
}
function RobotVariables () {
    MaxLife = 5
    PlayerSpeed = 100
    PlayerLoading = 0
    Invincibility = 1
    Speed1 = 0
    AbilityRampage = false
    AbilityHeal = false
    AbilityTurret = false
}
function CreateEnemy () {
    EnemySprite = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
}
sprites.onCreated(SpriteKind.Projectile, function (sprite) {
    sprite.setFlag(SpriteFlag.DestroyOnWall, true)
    sprites.setDataNumber(sprite, "ProjectileStrength", BulletPierce)
    timer.after(5000, function () {
        sprites.destroy(sprite)
    })
})
function AbilityArrays () {
    AbilityCharacter = [img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 7 b b c 
        d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
        d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
        d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
        b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
        c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
        b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
        c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
        c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
        b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
        c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
        c c c 6 6 6 6 7 7 6 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `, img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 7 7 7 7 7 6 7 7 7 b b c 
        d b 7 7 7 7 6 6 6 6 6 6 7 7 b c 
        d b 7 6 6 6 7 6 7 7 6 6 7 7 b c 
        d b 7 7 6 6 6 6 6 6 6 7 7 7 b c 
        b b 7 7 7 7 7 6 6 6 7 7 7 7 c c 
        c b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
        b b 7 7 6 6 6 7 6 7 6 6 6 7 c c 
        c c 7 7 6 7 6 7 7 7 6 7 6 7 c c 
        c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
        b c 7 6 6 7 7 6 7 6 7 7 6 6 c c 
        c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
        c c c 6 7 7 7 7 6 7 7 7 7 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `, img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 6 6 6 6 6 6 6 6 7 b b c 
        d b 7 7 6 7 7 6 7 7 6 6 6 7 b c 
        d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
        d b 7 7 6 7 7 6 7 7 6 7 6 7 b c 
        b b 7 7 6 6 6 6 6 6 6 6 7 7 c c 
        c b 7 7 7 6 6 6 6 6 6 7 7 7 b c 
        b b 7 6 6 6 6 6 6 6 6 6 6 7 c c 
        c c 6 6 6 6 7 7 6 7 6 6 6 6 c c 
        c c 6 7 7 6 7 7 6 7 6 7 7 6 c c 
        b c 6 7 6 7 6 6 6 6 7 6 6 7 c c 
        c c 7 6 7 7 7 7 7 7 7 6 7 7 c c 
        c c c 7 6 7 7 7 7 7 7 7 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `]
    AbilityPassive = [
    img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 7 7 7 7 7 7 7 7 7 b b c 
        d b 7 7 7 7 6 6 7 6 6 7 7 7 b c 
        d b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
        d b 7 6 6 7 7 6 6 6 7 7 7 7 b c 
        b b 7 6 6 6 7 7 6 7 7 6 6 7 c c 
        c b 7 7 6 6 6 7 7 7 6 6 6 7 b c 
        b b 7 6 6 6 7 7 7 6 6 6 7 7 c c 
        c c 7 6 6 7 7 6 7 7 6 6 6 7 c c 
        c c 7 7 7 7 6 6 6 7 7 6 6 7 c c 
        b c 7 7 7 6 6 6 6 6 7 7 7 7 c c 
        c c 7 7 7 6 6 7 6 6 7 7 7 7 c c 
        c c c 7 7 7 7 7 7 7 7 7 7 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,
    assets.image`AbilityReroll`,
    assets.image`AbilityBounce`,
    img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 6 7 7 7 7 6 6 7 7 7 7 6 b c 
        d b 7 7 6 6 7 7 7 7 6 6 7 7 b c 
        d b 7 6 7 7 6 7 7 6 6 7 6 7 b c 
        b b 7 6 6 6 6 6 6 7 6 7 6 7 c c 
        c b 7 6 7 7 7 7 6 6 6 7 6 7 b c 
        b b 7 6 6 6 6 6 7 7 6 7 6 7 c c 
        c c 7 7 6 7 7 6 7 7 6 6 7 7 c c 
        c c 6 7 7 6 6 6 6 6 6 7 7 6 c c 
        b c 6 6 7 7 6 7 7 6 7 7 6 6 c c 
        c c 6 6 6 7 7 6 6 7 7 6 6 6 c c 
        c c c 6 6 6 7 7 7 7 6 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `
    ]
    ArrayAbilityActive = [
    assets.image`AbilityBomb`,
    img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 7 7 7 7 7 7 7 7 7 b b c 
        d b 7 7 7 7 7 7 7 7 6 7 7 7 b c 
        d b 7 7 7 7 7 7 7 6 7 6 7 7 b c 
        d b 7 7 7 6 6 6 6 7 7 7 6 7 b c 
        b b 7 7 6 7 7 7 7 7 7 6 7 7 c c 
        c b 7 6 7 7 7 7 7 7 6 7 7 7 b c 
        b b 7 6 6 7 7 6 6 6 6 7 7 7 c c 
        c c 7 6 7 6 6 6 7 6 6 7 7 7 c c 
        c c 7 6 6 6 6 6 6 6 6 7 7 7 c c 
        b c 7 7 6 6 6 7 6 6 7 7 7 7 c c 
        c c 7 7 7 6 6 6 6 7 7 7 7 7 c c 
        c c c 7 7 7 7 7 7 7 7 7 7 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,
    img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 6 6 6 6 6 6 6 6 6 6 b b c 
        d b 7 7 6 6 6 6 6 7 7 6 6 6 b c 
        d b 6 7 7 6 6 6 7 7 6 6 6 6 b c 
        d b 6 7 7 7 7 7 7 7 6 6 6 6 b c 
        b b 6 6 7 6 6 6 7 6 6 6 6 6 c c 
        c b 6 7 6 7 6 7 7 7 7 7 7 7 b c 
        b b 6 7 7 6 6 6 7 7 7 7 7 7 c c 
        c c 6 6 7 6 6 7 7 7 7 7 7 7 c c 
        c c 6 7 7 7 6 7 7 6 6 6 6 6 c c 
        b c 7 7 6 7 7 7 7 7 6 6 6 6 c c 
        c c 7 6 6 6 6 6 7 7 7 6 6 6 c c 
        c c c 6 6 6 6 6 6 6 7 6 6 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `,
    img`
        . d d d d d b b c b c c c c c . 
        d d b b b b b b b b b b b b d c 
        d b b 7 7 7 7 7 7 7 7 7 7 b b c 
        d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
        d b 7 7 7 6 6 6 6 6 6 7 7 7 b c 
        d b 7 7 7 6 7 7 7 7 6 6 7 7 b c 
        b b 7 7 7 6 6 7 6 7 6 6 7 7 c c 
        c b 7 7 7 6 7 7 7 7 6 6 7 7 b c 
        b b 7 7 7 6 6 6 6 6 6 7 7 7 c c 
        c c 7 7 6 7 7 6 6 7 7 6 7 7 c c 
        c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
        b c 7 7 6 7 7 6 6 7 7 6 7 7 c c 
        c c 7 7 7 7 7 6 6 7 7 7 7 7 c c 
        c c c 7 7 7 7 6 6 7 7 7 7 c c c 
        c b c c c c c c c c c c c c b c 
        . c c c c c c c c c c c c c c . 
        `
    ]
}
function PlayerDamaged () {
    if (Invincibility == 1) {
        Invincibility = 0
        info.changeLifeBy(-1)
        scene.cameraShake(4, 500)
        pause(1500)
        Invincibility = 1
    }
}
sprites.onOverlap(SpriteKind.ItemDrop, SpriteKind.PickupRange, function (sprite, otherSprite) {
    sprite.follow(Robot, PlayerSpeed * 2)
})
// 0 = Invincible
// 1 = Not invincible
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    if (!(AbilityRampage)) {
        PlayerDamaged()
    } else {
        if (blockSettings.readNumber("Character") == 0) {
            otherSprite.vx = sprite.vx * 2.5
            otherSprite.vy = sprite.vy * 2.5
        }
        if (!(sprites.readDataBoolean(otherSprite, "Invincibility"))) {
            sprites.setDataBoolean(otherSprite, "Invincibility", true)
            if (Math.percentChance(CritChance)) {
                sprites.changeDataNumberBy(otherSprite, "EnemyLife", BulletDamage * -1 * CritMultiplier)
                CreateCritDamageNumbers(otherSprite)
            } else {
                sprites.changeDataNumberBy(otherSprite, "EnemyLife", BulletDamage * -1)
                CreateDamageNumbers(otherSprite)
            }
            if (sprites.readDataNumber(otherSprite, "EnemyLife") <= 0) {
                otherSprite.destroy(effects.ashes, 100)
            } else {
                if (sprites.readDataNumber(otherSprite, "EnemyType") == 0) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`EnemyHurtLeft`,
                    100,
                    true
                    )
                } else if (sprites.readDataNumber(otherSprite, "EnemyType") == 1) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`SmallEnemyDamagedAni`,
                    120,
                    true
                    )
                } else if (sprites.readDataNumber(otherSprite, "EnemyType") == 2) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`BatEnemyDamaged`,
                    70,
                    true
                    )
                } else {
                	
                }
                pause(200)
                sprites.setDataBoolean(otherSprite, "Invincibility", false)
                animation.stopAnimation(animation.AnimationTypes.All, otherSprite)
                if (sprites.readDataNumber(otherSprite, "EnemyType") == 0) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`EnemyMove2`,
                    100,
                    true
                    )
                } else if (sprites.readDataNumber(otherSprite, "EnemyType") == 1) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`SmallEnemyMove`,
                    120,
                    true
                    )
                } else if (sprites.readDataNumber(otherSprite, "EnemyType") == 2) {
                    animation.runImageAnimation(
                    otherSprite,
                    assets.animation`BatEnemyMove`,
                    70,
                    true
                    )
                } else {
                	
                }
            }
        } else {
        	
        }
    }
})
function TriwalkerSelected () {
    MenuCharacterSelectText.onSelectionChanged(function (selection, selectedIndex) {
        if (selection == "Triwalker") {
            MenuSelected()
        } else {
            MenuUnselected()
        }
    })
}
let ArrayAbilityActive: Image[] = []
let AbilityPassive: Image[] = []
let AbilityCharacter: Image[] = []
let EnemySprite: Sprite = null
let Speed1 = 0
let ScoreText: TextSprite = null
let CritChanceText: TextSprite = null
let Borderidk: Sprite = null
let CritDamageText: TextSprite = null
let StatusBarBorder: Sprite = null
let Ability3: Sprite = null
let Ability2: Sprite = null
let SmallRange: Sprite = null
let RarityDigitList: number[] = []
let RarityPercentInfoList: number[] = []
let RarityTextList: string[] = []
let RarityChoice = 0
let UpgradeChoice = 0
let MousePointer: Sprite = null
let TextSpriteReset: TextSprite = null
let textSprite: TextSprite = null
let DeathMessageTextSprite: TextSprite = null
let MaxLife = 0
let RangeSize = 0
let myMenu: miniMenu.MenuSprite = null
let MenuStartGame: miniMenu.MenuSprite = null
let BulletSpreadRequirement = 0
let GracePeriod = false
let Music = 0
let CoinValue = 0
let LightBandWidth = 0
let Start = 0
let CharacterSelected = false
let BulletSize = 0
let FiringCooldown = 0
let FiringCooldown2 = 0
let Angle = 0
let MenuCharacterSelectIcons: miniMenu.MenuSprite = null
let BossImageList: Image[] = []
let Boss: Sprite = null
let Menuing = false
let ExpBar: StatusBarSprite = null
let ExpBacklog = 0
let PlayerLoading = 0
let ItemDropBool = false
let Upgrading = false
let EnemyLife = 0
let EnemyDropChance = 0
let EnemySpawnRate = 0
let EnemyInvincibility = 0
let EnemySpawnFrequency = 0
let EnemySize = 0
let EnemyChoice = 0
let BossLife = 0
let Rarity: Sprite = null
let Upgrade1: Sprite = null
let IconReroll: Sprite = null
let IconSkip: Sprite = null
let Background: Sprite = null
let BulletSpread = 0
let BulletAmount = 0
let GameOver = 0
let PlayerSpeed = 0
let BulletPierce = 0
let AbilityTurret = false
let BetterUpgradeTextList: string[] = []
let UpgradeTextList: string[] = []
let UpgradeAnimations: Image[][] = []
let UpgradeList: Image[] = []
let RarityList: Image[] = []
let projectile: Dart = null
let DmgNumber: TextSprite = null
let AbilityCoolingDown = false
let Robot: Sprite = null
let Invincibility = 0
let AbilityHeal = false
let AbilityRampage = false
let Pause = 0
let Ability1: Sprite = null
let MenuCharacterSelectText: miniMenu.MenuSprite = null
let MenuExit: miniMenu.MenuSprite = null
let OnExitMenu = false
let MenuDifficulty: miniMenu.MenuSprite = null
let EnemyDropList: Image[] = []
let EnemyItemDrop: Sprite = null
let EnemyDropChoice = 0
let Coin: Sprite = null
let CritMultiplier = 0
let BulletDamage = 0
let CritChance = 0
let Rerolls = 0
let DifficultyMenuing = false
stats.turnStats(true)
DifficultyMenuing = false
color.startFade(color.Black, color.originalPalette, 1000)
scene.setBackgroundImage(assets.image`Background`)
let StartMenuing = 1
OpenStartingMenu()
game.onUpdate(function () {
    if (Start == 1) {
        SmallRange.setPosition(scene.cameraProperty(CameraProperty.X), scene.cameraProperty(CameraProperty.Y) + 6)
        StatusBarBorder.setPosition(scene.cameraProperty(CameraProperty.X), scene.cameraProperty(CameraProperty.Y) + 53)
        ScoreText.setPosition(scene.cameraProperty(CameraProperty.X) + 63, scene.cameraProperty(CameraProperty.Y) - 45)
        Ability1.setPosition(scene.cameraProperty(CameraProperty.X) + 69, scene.cameraProperty(CameraProperty.Y) - 30)
        Ability2.setPosition(scene.cameraProperty(CameraProperty.X) + 69, scene.cameraProperty(CameraProperty.Y) - 12)
        Ability2.setPosition(scene.cameraProperty(CameraProperty.X) + 69, scene.cameraProperty(CameraProperty.Y) - 12)
        Ability3.setPosition(scene.cameraProperty(CameraProperty.X) + 69, scene.cameraProperty(CameraProperty.Y) + 6)
        CritDamageText.setPosition(scene.cameraProperty(CameraProperty.X) - 63, scene.cameraProperty(CameraProperty.Y) + 46)
        CritChanceText.setPosition(scene.cameraProperty(CameraProperty.X) + 63, scene.cameraProperty(CameraProperty.Y) + 46)
        Borderidk.setPosition(scene.cameraProperty(CameraProperty.X) + 2, scene.cameraProperty(CameraProperty.Y))
    }
})
game.onUpdate(function () {
    if (PlayerLoading == 1 && Start == 1) {
        if (Invincibility == 1) {
            if (blockSettings.readNumber("Character") == 0) {
                if (AbilityRampage) {
                    RobotRampageAnimations()
                } else {
                    RobotAnimations()
                }
                if (!(AbilityCoolingDown)) {
                    if (Math.percentChance(0.01)) {
                        if (Math.percentChance(2)) {
                            animation.runImageAnimation(
                            Ability1,
                            [img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c 1 1 1 1 1 1 1 1 1 1 c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b c c c c c c c c c c b b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                b b c c 2 c c c c c c 2 c c c c 
                                c b c c 2 2 c c c c 2 2 c c b c 
                                b b c c c 2 2 c c 2 2 c c c c c 
                                c c c c c c 2 c c 2 c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                b c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b f f f f f f f f f f b b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                b b f f 2 f f f f f f 2 f f c c 
                                c b f f 2 2 f f f f 2 2 f f b c 
                                b b f f f 2 2 f f 2 2 f f f c c 
                                c c f f f f 2 f f 2 f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                b c f f f f f f f f f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                c c c f f f f f f f f f f c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b d d d d d d d d d d d d b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c d d d d d d d d d d c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `],
                            50,
                            false
                            )
                            music.play(music.createSoundEffect(WaveShape.Noise, 3160, 3373, 255, 255, 500, SoundExpressionEffect.Tremolo, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                        }
                    } else if (Math.percentChance(0.25)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 6 b b c 
                            d b 7 7 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 7 6 6 7 6 7 6 7 6 7 7 b c 
                            d b 7 7 6 7 6 7 7 6 6 6 7 7 b c 
                            b b 7 7 6 7 7 6 6 6 6 7 7 7 c c 
                            c b 7 7 6 6 6 6 6 6 7 7 7 7 b c 
                            b b 7 7 7 7 6 6 6 6 6 6 6 7 c c 
                            c c 7 7 6 6 6 6 7 7 7 7 7 7 c c 
                            c c 7 7 7 7 6 7 7 6 7 7 6 6 c c 
                            b c 7 7 7 6 7 7 7 6 6 6 6 7 c c 
                            c c 7 7 7 6 6 6 6 6 7 7 6 7 c c 
                            c c c 7 6 6 7 7 7 7 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 1 1 1 1 d d d d d d b b c 
                            d b d d d d d 1 1 1 1 1 1 1 b c 
                            d b 1 1 1 1 1 1 d d d d d d b c 
                            d b d d d d d d 1 1 1 1 1 1 b c 
                            b b 1 1 1 1 1 1 d d d d d d c c 
                            c b d d d d d d 1 1 1 1 1 1 b c 
                            b b 1 1 1 1 1 1 d d d d d d c c 
                            c c d d d d d d 1 1 1 1 1 1 c c 
                            c c 1 1 1 1 1 1 d d d d d d c c 
                            b c d d d d d d 1 1 1 1 1 1 c c 
                            c c 1 1 1 1 1 1 d d d d d d c c 
                            c c c d d d d d 1 1 1 1 1 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 6 6 7 7 7 6 7 6 7 7 b c 
                            d b 7 7 6 7 6 7 6 6 7 6 7 7 b c 
                            d b 7 7 6 7 7 6 7 6 7 6 7 7 b c 
                            b b 7 7 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 7 7 7 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 6 6 6 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b b b b b b b b b b b b b c 
                            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            d b b b b b b b b b b b b b b c 
                            d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            b b b b b b b b b b b b b b c c 
                            c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                            b b b b b b b b b b b b b b c c 
                            c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c b b b b b b b b b b b b c c 
                            b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                            c c b b b b b b b b b b b b c c 
                            c c c 1 1 1 1 1 1 1 1 1 1 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    } else if (Math.percentChance(0.5)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 6 b b c 
                            d b 7 7 6 7 7 7 7 7 6 7 6 7 b c 
                            d b 7 7 6 6 7 7 7 6 6 7 6 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 6 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 6 7 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 6 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 7 7 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 7 7 6 6 7 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 6 7 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 6 6 6 6 6 7 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 6 6 6 7 c c 
                            c c 7 6 6 6 6 6 6 7 7 6 6 6 c c 
                            c c 6 7 7 6 7 7 6 6 6 6 7 6 c c 
                            b c 6 6 6 6 7 7 6 7 7 6 7 6 c c 
                            c c 6 6 6 6 6 6 7 7 7 7 7 7 c c 
                            c c c 7 7 7 7 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 6 7 7 7 7 7 6 7 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 7 6 7 6 7 6 7 6 7 6 7 b c 
                            b b 7 7 6 7 7 7 7 7 6 6 6 7 c c 
                            c b 7 7 6 6 6 6 6 6 6 6 7 7 b c 
                            b b 7 7 7 7 6 6 6 6 6 7 7 7 c c 
                            c c 7 7 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 7 6 7 7 6 7 6 7 7 6 6 6 c c 
                            b c 7 6 6 6 6 7 6 6 6 7 6 7 c c 
                            c c 7 6 7 7 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 6 6 6 6 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 6 7 7 7 6 6 7 6 7 7 b c 
                            d b 7 6 7 6 7 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 7 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    }
                } else {
                    AbilityCoolingDownAnimation()
                }
            } else if (blockSettings.readNumber("Character") == 1) {
                TriwalkerAnimation()
                if (!(AbilityCoolingDown)) {
                    if (Math.percentChance(0.5)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 7 7 7 6 6 6 6 6 6 7 7 b c 
                            d b 7 6 6 6 7 6 7 7 6 6 7 7 b c 
                            d b 7 7 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 7 7 6 6 6 7 7 7 7 c c 
                            c b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 6 6 7 6 7 6 6 6 7 c c 
                            c c 7 7 6 7 6 7 7 7 6 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            b c 7 6 6 7 7 6 7 6 7 7 6 6 c c 
                            c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 6 7 6 6 6 7 7 b b c 
                            d b 7 7 6 7 7 6 7 6 6 6 7 7 b c 
                            d b 7 6 6 6 6 6 6 7 6 6 7 7 b c 
                            d b 7 7 7 6 7 6 6 6 7 7 7 7 b c 
                            b b 7 7 7 7 6 6 6 6 6 7 7 7 c c 
                            c b 7 7 6 7 6 6 6 6 6 7 6 7 b c 
                            b b 7 7 6 6 6 7 7 7 6 6 6 7 c c 
                            c c 7 7 6 7 7 7 7 7 7 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            b c 7 6 7 7 7 6 6 6 7 7 7 6 c c 
                            c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
                            c c c 6 7 7 7 7 7 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 6 7 6 6 7 6 7 6 7 7 7 b c 
                            d b 7 7 7 6 7 6 7 6 6 6 7 7 b c 
                            d b 7 7 6 7 6 6 6 6 6 6 7 7 b c 
                            b b 7 7 6 7 7 6 6 6 7 7 7 7 c c 
                            c b 7 7 7 6 6 6 6 7 6 7 7 7 b c 
                            b b 7 7 7 7 6 6 6 7 6 7 6 7 c c 
                            c c 7 6 6 6 6 7 7 6 6 6 6 6 c c 
                            c c 7 6 6 7 7 7 7 6 7 7 6 6 c c 
                            b c 7 6 6 7 7 6 7 7 7 6 6 6 c c 
                            c c 7 6 6 7 7 6 6 7 7 7 7 7 c c 
                            c c c 7 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 7 7 7 7 b b c 
                            d b 7 7 7 7 6 7 6 6 6 7 7 7 b c 
                            d b 7 7 6 7 7 6 7 6 6 6 7 7 b c 
                            d b 7 6 6 6 6 6 6 7 6 6 7 7 b c 
                            b b 7 7 7 6 7 6 6 6 7 7 7 7 c c 
                            c b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 7 6 6 6 6 6 7 6 7 c c 
                            c c 7 7 6 6 6 7 7 7 6 6 6 7 c c 
                            c c 7 7 6 7 7 7 7 7 7 7 6 7 c c 
                            b c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            c c 7 6 7 7 7 6 6 6 7 7 7 6 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 7 7 7 6 6 6 6 6 6 7 7 b c 
                            d b 7 6 6 6 7 6 7 7 6 6 7 7 b c 
                            d b 7 7 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 7 7 6 6 6 7 7 7 7 c c 
                            c b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 6 6 7 6 7 6 6 6 7 c c 
                            c c 7 7 6 7 6 7 7 7 6 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            b c 7 6 6 7 7 6 7 6 7 7 6 6 c c 
                            c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    } else if (Math.percentChance(0.25)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 5 7 5 7 5 7 4 7 5 7 b b c 
                            d b 7 5 7 5 6 4 6 4 6 4 7 5 b c 
                            d b 7 4 6 4 7 4 7 5 6 4 7 5 b c 
                            d b 7 5 6 4 6 4 6 4 6 5 7 5 b c 
                            b b 7 5 7 2 7 4 6 4 7 2 7 5 c c 
                            c b 7 5 7 2 6 4 6 4 6 2 7 5 b c 
                            b b 7 5 6 2 6 4 6 4 6 2 6 5 c c 
                            c c 7 5 6 5 6 2 7 2 6 5 6 5 c c 
                            c c 7 4 6 4 7 2 7 2 7 4 6 4 c c 
                            b c 7 4 6 5 7 4 7 4 7 5 6 4 c c 
                            c c 7 4 7 5 7 5 6 5 7 5 7 4 c c 
                            c c c 4 7 5 7 5 6 5 7 5 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b f f f f f f f f f f b b c 
                            d b f f f f f f f f f f f f b c 
                            d b f f f f f f f f f f f f b c 
                            d b f f f f f f f f f f f f b c 
                            b b f f f f f f f f f f f f c c 
                            c b f f f f f f f f f f f f b c 
                            b b f f f f f f f f f f f f c c 
                            c c f f f f f f f f f f f f c c 
                            c c f f f f f f f f f f f f c c 
                            b c f f f f f f f f f f f f c c 
                            c c f f f f f f f f f f f f c c 
                            c c c f f f f f f f f f f c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 7 7 7 7 7 7 6 6 6 2 7 b c 
                            d b 7 2 1 2 1 9 9 6 6 6 2 7 b c 
                            d b 2 2 2 9 9 1 9 7 2 2 7 7 b c 
                            b b 7 2 9 9 9 7 9 6 7 2 2 7 c c 
                            c b 7 7 1 2 1 1 9 6 6 7 7 7 b c 
                            b b 7 7 1 1 1 9 9 6 6 6 6 7 c c 
                            c c 7 7 7 6 6 6 7 6 6 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 8 8 8 c c 
                            b c 7 6 6 7 7 6 7 6 6 8 8 7 c c 
                            c c 7 6 7 7 7 7 6 7 7 6 6 8 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 7 7 7 6 6 6 6 6 6 7 7 b c 
                            d b 7 6 6 6 7 6 7 7 6 6 7 7 b c 
                            d b 7 7 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 7 7 6 6 6 7 7 7 7 c c 
                            c b 7 7 7 7 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 6 6 7 6 7 6 6 6 7 c c 
                            c c 7 7 6 7 6 7 7 7 6 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            b c 7 6 6 7 7 6 7 6 7 7 6 6 c c 
                            c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    } else if (Math.percentChance(0.01)) {
                        if (Math.percentChance(2)) {
                            animation.runImageAnimation(
                            Ability1,
                            [img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c 1 1 1 1 1 1 1 1 1 1 c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b c c c c c c c c c c b b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                b b c c 2 c c c c c c 2 c c c c 
                                c b c c 2 2 c c c c 2 2 c c b c 
                                b b c c c 2 2 c c 2 2 c c c c c 
                                c c c c c c 2 c c 2 c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                b c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b f f f f f f f f f f b b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                b b f f 2 f f f f f f 2 f f c c 
                                c b f f 2 2 f f f f 2 2 f f b c 
                                b b f f f 2 2 f f 2 2 f f f c c 
                                c c f f f f 2 f f 2 f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                b c f f f f f f f f f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                c c c f f f f f f f f f f c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b d d d d d d d d d d d d b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c d d d d d d d d d d c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `],
                            50,
                            true
                            )
                            music.play(music.createSoundEffect(WaveShape.Noise, 2459, 2815, 255, 255, 500, SoundExpressionEffect.Tremolo, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                        }
                    } else {
                    	
                    }
                } else {
                    AbilityCoolingDownAnimation()
                }
            } else if (blockSettings.readNumber("Character") == 2) {
                if (AbilityHeal) {
                    FlyerAbilityAnimation()
                } else {
                    FlyerAnimation()
                }
                if (!(AbilityCoolingDown)) {
                    if (Math.percentChance(0.25)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 7 6 7 7 6 7 7 6 6 6 7 b c 
                            d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
                            d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
                            b b 7 6 7 7 6 7 7 6 7 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 6 6 6 6 6 7 7 7 7 c c 
                            c c 6 6 6 6 6 6 6 6 6 6 7 7 c c 
                            c c 6 6 6 7 7 6 7 6 6 6 6 7 c c 
                            b c 7 7 6 7 7 6 7 6 7 7 6 7 c c 
                            c c 7 6 7 6 6 6 6 7 6 6 7 7 c c 
                            c c c 7 6 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 7 7 7 7 6 6 7 b b c 
                            d b 7 7 6 7 6 6 6 6 6 6 6 7 b c 
                            d b 7 7 6 7 7 6 7 7 6 7 6 7 b c 
                            d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
                            b b 7 7 6 6 7 6 7 7 6 6 7 7 c c 
                            c b 7 7 7 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 6 6 6 6 6 6 6 6 6 6 6 c c 
                            c c 6 7 7 6 7 7 6 7 6 7 7 6 c c 
                            b c 6 7 6 7 7 7 6 7 7 6 6 7 c c 
                            c c 7 6 7 7 6 6 6 6 7 6 7 7 c c 
                            c c c 7 6 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 7 6 6 6 7 6 6 7 b b c 
                            d b 7 6 7 7 7 6 7 7 7 6 6 7 b c 
                            d b 7 6 7 7 6 6 6 7 7 6 6 7 b c 
                            d b 7 6 7 7 7 6 7 7 7 6 6 7 b c 
                            b b 7 6 6 7 6 6 6 7 6 6 7 7 c c 
                            c b 7 7 6 7 6 6 6 7 6 6 7 7 b c 
                            b b 7 6 6 7 6 6 6 7 6 6 6 7 c c 
                            c c 6 6 6 7 7 7 6 7 7 6 6 6 c c 
                            c c 6 7 6 7 7 7 6 7 7 6 7 6 c c 
                            b c 6 6 7 7 6 6 6 7 6 7 6 7 c c 
                            c c 7 7 7 7 7 7 7 7 7 7 7 7 c c 
                            c c c 6 7 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 7 6 7 7 6 7 7 6 6 6 7 b c 
                            d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
                            d b 7 7 6 7 7 6 7 7 6 7 6 7 b c 
                            b b 7 7 6 6 6 6 6 6 6 6 7 7 c c 
                            c b 7 7 7 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 6 6 6 7 7 6 7 6 6 6 6 c c 
                            c c 6 7 7 6 7 7 6 7 6 7 7 6 c c 
                            b c 6 7 6 7 6 6 6 6 7 6 6 7 c c 
                            c c 7 6 7 7 7 7 7 7 7 6 7 7 c c 
                            c c c 7 6 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    } else if (Math.percentChance(0.5)) {
                        animation.runImageAnimation(
                        Ability1,
                        [img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 7 6 7 7 6 7 7 6 6 6 7 b c 
                            d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
                            d b 7 7 7 7 7 7 7 7 7 7 7 7 b c 
                            b b 7 6 7 7 6 7 7 6 7 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 6 6 6 6 6 6 7 7 7 7 c c 
                            c c 6 6 6 6 6 6 6 6 6 6 7 7 c c 
                            c c 6 6 6 7 7 6 7 6 6 6 6 7 c c 
                            b c 7 7 6 7 7 6 7 6 7 7 6 7 c c 
                            c c 7 6 7 6 6 6 6 7 6 6 7 7 c c 
                            c c c 7 6 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 7 7 7 7 6 7 7 7 b b c 
                            d b 7 7 7 7 6 6 6 6 6 6 7 7 b c 
                            d b 7 7 7 7 7 6 7 6 6 6 7 7 b c 
                            d b 7 7 7 7 6 6 6 6 6 6 6 7 b c 
                            b b 7 6 6 6 7 7 6 7 6 7 6 7 c c 
                            c b 7 7 6 6 7 7 6 7 7 7 6 7 b c 
                            b b 7 7 7 7 7 7 7 7 7 6 6 7 c c 
                            c c 7 7 7 7 7 7 7 7 7 7 6 7 c c 
                            c c 7 6 6 6 7 6 7 6 7 6 6 6 c c 
                            b c 7 6 6 7 7 6 7 6 7 7 6 6 c c 
                            c c 7 6 7 7 7 7 6 7 7 7 7 6 c c 
                            c c c 6 7 7 7 7 6 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 3 8 8 8 8 8 8 8 8 3 b b c 
                            d b 3 3 8 3 3 8 3 3 8 8 8 3 b c 
                            d b 3 3 8 3 8 8 8 3 8 3 8 3 b c 
                            d b 3 3 8 3 3 8 3 3 8 3 8 3 b c 
                            b b 3 3 8 8 8 8 8 8 8 8 3 3 c c 
                            c b 3 3 3 8 8 8 8 8 8 3 3 3 b c 
                            b b 3 8 8 8 8 8 8 8 8 8 8 3 c c 
                            c c 8 8 8 8 3 3 8 3 8 8 8 8 c c 
                            c c 8 3 3 8 3 3 8 3 8 3 3 8 c c 
                            b c 8 3 8 3 8 8 8 8 3 8 8 3 c c 
                            c c 3 8 3 3 3 3 3 3 3 8 3 3 c c 
                            c c c 3 8 3 3 3 3 3 3 3 8 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 7 6 6 6 6 6 6 6 6 b b c 
                            d b f 7 7 6 7 7 6 7 7 6 6 6 b c 
                            d b f 7 7 6 7 6 6 6 7 6 7 6 b c 
                            d b f 7 7 6 7 7 6 7 7 6 7 6 b c 
                            b b f 7 7 6 6 6 6 6 6 6 6 7 c c 
                            c b f 7 7 7 6 6 6 6 6 6 7 7 b c 
                            b b f 7 6 6 6 6 6 6 6 6 6 6 c c 
                            c c f 6 6 6 6 7 7 6 7 6 6 6 c c 
                            c c f 6 7 7 6 7 7 6 7 6 7 7 c c 
                            b c f 6 7 6 7 6 6 6 6 7 6 6 c c 
                            c c f 7 6 7 7 7 7 7 7 7 6 7 c c 
                            c c c 7 7 6 7 7 7 7 7 7 7 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 9 9 9 9 9 9 9 9 9 3 b b c 
                            d b 9 3 3 3 3 3 9 3 3 9 3 3 b c 
                            d b 3 9 9 3 3 3 9 9 3 9 3 3 b c 
                            d b 3 3 9 3 9 3 9 3 9 3 9 3 b c 
                            b b 3 3 9 3 3 3 3 3 9 9 9 3 c c 
                            c b 3 3 9 9 9 9 9 9 9 9 3 3 b c 
                            b b 3 3 3 3 9 9 9 9 9 3 3 3 c c 
                            c c 3 3 9 9 9 9 9 9 9 9 9 3 c c 
                            c c 3 9 3 3 9 3 9 3 3 9 9 9 c c 
                            b c 3 9 9 9 9 3 9 9 9 3 9 3 c c 
                            c c 3 9 3 3 9 9 9 3 3 9 3 9 c c 
                            c c c 9 9 9 9 3 9 9 9 9 3 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 6 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 6 7 7 7 7 7 6 7 6 7 7 b c 
                            d b 7 6 7 7 6 7 7 6 7 6 7 7 b c 
                            d b 7 6 7 6 6 6 7 6 7 6 7 7 b c 
                            b b 7 6 7 7 6 7 7 6 6 6 7 7 c c 
                            c b 7 6 6 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 7 7 6 6 6 6 6 7 7 7 7 c c 
                            c c 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 7 7 6 7 7 6 7 7 6 6 6 c c 
                            b c 6 6 6 6 7 7 6 6 6 6 7 6 c c 
                            c c 6 7 7 6 6 6 6 7 7 6 7 6 c c 
                            c c c 6 6 6 6 7 7 6 6 6 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `,img`
                            . d d d d d b b c b c c c c c . 
                            d d b b b b b b b b b b b b d c 
                            d b b 7 6 6 6 6 6 6 6 6 7 b b c 
                            d b 7 7 6 7 7 6 7 7 6 6 6 7 b c 
                            d b 7 7 6 7 6 6 6 7 6 7 6 7 b c 
                            d b 7 7 6 7 7 6 7 7 6 7 6 7 b c 
                            b b 7 7 6 6 6 6 6 6 6 6 7 7 c c 
                            c b 7 7 7 6 6 6 6 6 6 7 7 7 b c 
                            b b 7 6 6 6 6 6 6 6 6 6 6 7 c c 
                            c c 6 6 6 6 7 7 6 7 6 6 6 6 c c 
                            c c 6 7 7 6 7 7 6 7 6 7 7 6 c c 
                            b c 6 7 6 7 6 6 6 6 7 6 6 7 c c 
                            c c 7 6 7 7 7 7 7 7 7 6 7 7 c c 
                            c c c 7 6 7 7 7 7 7 7 7 6 c c c 
                            c b c c c c c c c c c c c c b c 
                            . c c c c c c c c c c c c c c . 
                            `],
                        50,
                        false
                        )
                    } else if (Math.percentChance(0.01)) {
                        if (Math.percentChance(2)) {
                            animation.runImageAnimation(
                            Ability1,
                            [img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c 1 1 1 1 1 1 1 1 1 1 c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b c c c c c c c c c c b b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                d b c c c c c c c c c c c c b c 
                                b b c c 2 c c c c c c 2 c c c c 
                                c b c c 2 2 c c c c 2 2 c c b c 
                                b b c c c 2 2 c c 2 2 c c c c c 
                                c c c c c c 2 c c 2 c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                b c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c c c c c c c c c c c c c c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b f f f f f f f f f f b b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                d b f f f f f f f f f f f f b c 
                                b b f f 2 f f f f f f 2 f f c c 
                                c b f f 2 2 f f f f 2 2 f f b c 
                                b b f f f 2 2 f f 2 2 f f f c c 
                                c c f f f f 2 f f 2 f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                b c f f f f f f f f f f f f c c 
                                c c f f f f f f f f f f f f c c 
                                c c c f f f f f f f f f f c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `,img`
                                . d d d d d b b c b c c c c c . 
                                d d b b b b b b b b b b b b d c 
                                d b b 1 1 1 1 1 1 1 1 1 1 b b c 
                                d b d d d d d d d d d d d d b c 
                                d b 1 1 1 1 1 1 1 1 1 1 1 1 b c 
                                d b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c b d d d d d d d d d d d d b c 
                                b b 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                b c d d d d d d d d d d d d c c 
                                c c 1 1 1 1 1 1 1 1 1 1 1 1 c c 
                                c c c d d d d d d d d d d c c c 
                                c b c c c c c c c c c c c c b c 
                                . c c c c c c c c c c c c c c . 
                                `],
                            50,
                            false
                            )
                            music.play(music.createSoundEffect(WaveShape.Noise, 2459, 2815, 255, 255, 500, SoundExpressionEffect.Tremolo, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
                        }
                    }
                } else {
                    AbilityCoolingDownAnimation()
                }
            } else {
            	
            }
        } else if (Invincibility == 0) {
            if (blockSettings.readNumber("Character") == 0) {
                if (AbilityRampage) {
                    RobotRampageAnimations()
                } else {
                    RobotDamagedAnimation()
                }
            } else if (blockSettings.readNumber("Character") == 1) {
                TriwalkerDamagedAnimation()
            } else if (blockSettings.readNumber("Character") == 2) {
                if (AbilityHeal) {
                    FlyerAbilityAnimation()
                } else {
                    FlyerDamagedAnimation()
                }
            } else {
            	
            }
        }
    }
})
game.onUpdate(function () {
    if (Start == 1) {
        if (!(Upgrading)) {
            if (ExpBar.value >= 100) {
                animation.runImageAnimation(
                StatusBarBorder,
                assets.animation`UpgradeBar`,
                100,
                false
                )
                ExpBar.value = 0
                CoinValue = CoinValue / 1.25
                PauseAndMakeUpgrade()
            }
        }
    }
})
game.onUpdate(function () {
    BulletSpread = BulletAmount * 3
})
game.onUpdate(function () {
    if (Pause == 1) {
        Invincibility = 0
        lantern.startLanternEffect(MousePointer)
        lantern.setLightBandWidth(40)
        characterAnimations.loopFrames(
        MousePointer,
        assets.animation`MovingLeftCursor`,
        100,
        characterAnimations.rule(Predicate.FacingRight)
        )
        characterAnimations.loopFrames(
        MousePointer,
        assets.animation`MovingRightCursor`,
        100,
        characterAnimations.rule(Predicate.FacingLeft)
        )
        characterAnimations.loopFrames(
        MousePointer,
        assets.animation`ReadyRightCursor`,
        100,
        characterAnimations.rule(Predicate.NotMoving, Predicate.FacingRight)
        )
        characterAnimations.loopFrames(
        MousePointer,
        assets.animation`ReadyLeftCursor`,
        100,
        characterAnimations.rule(Predicate.NotMoving, Predicate.FacingLeft)
        )
    }
})
game.onUpdate(function () {
    if (Pause == 0) {
        for (let value3 of sprites.allOfKind(SpriteKind.Enemy)) {
            value3.follow(Robot, 35)
        }
        for (let value32 of sprites.allOfKind(SpriteKind.BossEnemy)) {
            value32.follow(Robot, 40)
        }
    } else if (Pause == 1) {
        for (let value5 of sprites.allOfKind(SpriteKind.Enemy)) {
            value5.follow(Robot, 0)
        }
        for (let value52 of sprites.allOfKind(SpriteKind.BossEnemy)) {
            value52.follow(Robot, 0)
        }
    }
})
game.onUpdate(function () {
    if (GameOver == 1) {
        Invincibility = 0
    }
})
game.onUpdate(function () {
    if (GameOver == 1) {
        EnemySpawnRate += EnemySpawnRate - 500
    }
})
game.onUpdate(function () {
    if (Start == 1) {
        profilelife.setMaxLife(MaxLife)
        info.player4.setScore(CritChance)
        info.player3.setScore(CritMultiplier * 100)
    }
})
game.onUpdateInterval(5000, function () {
    if (Pause == 0 && Start == 1) {
        if (EnemySize < 30) {
            EnemySize += 1
        }
    }
})
game.onUpdateInterval(5000, function () {
    if (Pause == 0 && Start == 1) {
        BossLife += 3
    }
})
game.onUpdate(function () {
    if (DifficultyMenuing) {
        MenuDifficulty.onButtonPressed(controller.A, function (selection, selectedIndex) {
            MenuDifficulty.close()
            if (selection == "Easy") {
                MenuDifficulty = miniMenu.createMenu(
                miniMenu.createMenuItem("Easy", assets.image`EasyDifficultyIconSelected`),
                miniMenu.createMenuItem("Medium", assets.image`Enemy2`),
                miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
                miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
                )
                CreateDifficultyMenu()
                blockSettings.writeNumber("Difficulty", 1)
                MenuDifficulty.sayText("Difficulty set to easy", 2000, true)
            } else if (selection == "Medium") {
                MenuDifficulty = miniMenu.createMenu(
                miniMenu.createMenuItem("Easy", assets.image`SmallEnemy3`),
                miniMenu.createMenuItem("Medium", assets.image`MediumDifficultyIconSelected`),
                miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
                miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
                )
                CreateDifficultyMenu()
                blockSettings.writeNumber("Difficulty", 2)
                MenuDifficulty.moveSelection(miniMenu.MoveDirection.Right)
                MenuDifficulty.sayText("Difficulty set to medium", 2000, true)
            } else if (selection == "Hard") {
                MenuDifficulty = miniMenu.createMenu(
                miniMenu.createMenuItem("Easy", assets.image`SmallEnemy4`),
                miniMenu.createMenuItem("Medium", assets.image`Enemy0`),
                miniMenu.createMenuItem("Hard", assets.image`HardDifficultyIconSelected`),
                miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIcon`)
                )
                CreateDifficultyMenu()
                blockSettings.writeNumber("Difficulty", 3)
                for (let index = 0; index < 2; index++) {
                    MenuDifficulty.moveSelection(miniMenu.MoveDirection.Right)
                }
                MenuDifficulty.sayText("Good Luck...", 2000, true)
            } else if (selection == "Custom") {
                MenuDifficulty.sayText("Difficulty set to" + "Custom", 2000, true)
                MenuDifficulty = miniMenu.createMenu(
                miniMenu.createMenuItem("Easy", assets.image`SmallEnemy1`),
                miniMenu.createMenuItem("Medium", assets.image`Enemy1`),
                miniMenu.createMenuItem("Hard", assets.image`MinisBoss`),
                miniMenu.createMenuItem("Custom", assets.image`CustomDifficultyIconSelected`)
                )
                CreateDifficultyMenu()
                for (let index = 0; index < 3; index++) {
                    MenuDifficulty.moveSelection(miniMenu.MoveDirection.Right)
                }
                game.splash("Coming soon")
                blockSettings.writeNumber("Difficulty", 4)
            } else {
            	
            }
        })
    }
})
game.onUpdate(function () {
    if (DifficultyMenuing) {
        if (blockSettings.readNumber("Difficulty") == 1) {
            MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
                if (selection == "Easy") {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 1)
                } else {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
                }
            })
        } else if (blockSettings.readNumber("Difficulty") == 2) {
            MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
                if (selection == "Medium") {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 1)
                } else {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
                }
            })
        } else if (blockSettings.readNumber("Difficulty") == 3) {
            MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
                if (selection == "Hard") {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 1)
                } else {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
                }
            })
        } else if (blockSettings.readNumber("Difficulty") == 4) {
            MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
                if (selection == "Custom") {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 1)
                } else {
                    MenuDifficulty.setStyleProperty(miniMenu.StyleKind.Title, miniMenu.StyleProperty.Foreground, 15)
                }
            })
        } else {
        	
        }
    }
})
game.onUpdate(function () {
    if (DifficultyMenuing) {
        MenuDifficulty.onSelectionChanged(function (selection, selectedIndex) {
            if (OnExitMenu) {
                MenuDifficulty.setTitle("Exit?")
            } else if (!(OnExitMenu)) {
                if (selection == "Easy") {
                    if (blockSettings.exists("Easy Difficulty")) {
                        MenuDifficulty.setTitle("" + selection + " - High Score" + ":" + convertToText(blockSettings.readNumber("Easy Difficulty")))
                    } else {
                        MenuDifficulty.setTitle(selection)
                    }
                } else if (selection == "Medium") {
                    if (blockSettings.exists("Medium Difficulty")) {
                        MenuDifficulty.setTitle("" + selection + " - High Score" + ":" + convertToText(blockSettings.readNumber("Medium Difficulty")))
                    } else {
                        MenuDifficulty.setTitle(selection)
                    }
                } else if (selection == "Hard") {
                    if (blockSettings.exists("Hard Difficulty")) {
                        MenuDifficulty.setTitle("" + selection + " - High Score" + ":" + convertToText(blockSettings.readNumber("Hard Difficulty")))
                    } else {
                        MenuDifficulty.setTitle(selection)
                    }
                } else if (selection == "Custom") {
                    if (blockSettings.exists("Custom Difficulty")) {
                        MenuDifficulty.setTitle("" + selection + " - High Score" + ":" + convertToText(blockSettings.readNumber("Custom Difficulty")))
                    } else {
                        MenuDifficulty.setTitle(selection)
                    }
                }
            }
        })
    }
})
game.onUpdateInterval(1000, function () {
    if (Pause == 0 && Start == 1) {
        EnemySpawnRate = EnemySpawnRate - 5
    }
})
game.onUpdateInterval(60000, function () {
    if (Pause == 0 && Start == 1) {
        EnemySpawnFrequency += 1
    }
})
forever(function () {
    if (Music == 1) {
    	
    }
})
forever(function () {
    if (Music == 1) {
    	
    }
})
// 1 = Up
// 
// 2 = Down
// 
// 3 = Left
// 
// 4 = Right s
forever(function () {
    if (PlayerLoading == 1 && Pause == 0) {
        pause(EnemySpawnRate)
        for (let index = 0; index < EnemySpawnFrequency; index++) {
            CreateEnemy()
            // Right
            EnemySprite.setPosition(Robot.x - randint(130, 140), Robot.y - randint(130, -130))
        }
    }
})
forever(function () {
    if (PlayerLoading == 1 && Pause == 0) {
        pause(EnemySpawnRate)
        for (let index = 0; index < EnemySpawnFrequency; index++) {
            CreateEnemy()
            // Down
            EnemySprite.setPosition(Robot.x + randint(-160, 170), Robot.y + randint(120, 130))
        }
    }
})
forever(function () {
    if (PlayerLoading == 1 && Pause == 0) {
        pause(EnemySpawnRate)
        for (let index = 0; index < EnemySpawnFrequency; index++) {
            CreateEnemy()
            // Left
            EnemySprite.setPosition(Robot.x + randint(130, 140), Robot.y + randint(130, -130))
        }
    }
})
forever(function () {
    if (PlayerLoading == 1 && Pause == 0) {
        pause(EnemySpawnRate)
        for (let index = 0; index < EnemySpawnFrequency; index++) {
            CreateEnemy()
            // Up
            EnemySprite.setPosition(Robot.x - randint(-170, 170), Robot.y - randint(120, 130))
        }
    }
})
game.onUpdateInterval(30000, function () {
    if (Pause == 0 && Start == 1) {
        if (GracePeriod) {
            GracePeriod = false
            timer.after(30000, function () {
                CreateBoss()
            })
        } else {
            CreateBoss()
        }
    }
})
game.onUpdateInterval(20000, function () {
    if (Pause == 0 && Start == 1) {
        EnemyLife += 1
    }
})
