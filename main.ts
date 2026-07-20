controller.A.onEvent(ControllerButtonEvent.Pressed, function on_a_pressed() {
    
    myBall2 = carnival.createProjectileBallFromSprite(assets.image`
        ball-blue
        `, myBall)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Booth, function on_on_overlap(sprite: Sprite, otherSprite: Sprite) {
    sprite.destroy()
    info.changeScoreBy(-1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function on_on_overlap2(sprite2: Sprite, otherSprite2: Sprite) {
    otherSprite2.destroy()
    sprite2.destroy()
    info.changeScoreBy(1)
    music.baDing.play()
})
let projectile : Sprite = null
let myBall2 : Ball = null
let myBall : Ball = null
scene.setBackgroundImage(assets.image`
    wildWest
    `)
myBall = carnival.create(assets.image`
    ball-yellow
    `, SpriteKind.Player)
myBall.setPosition(80, 90)
myBall.controlBallWithArrowKeys()
myBall.setTraceMulti(carnival.Tracers.Cross)
let myBooth = sprites.create(assets.image`
    booth
    `, SpriteKind.Booth)
myBooth.z = 20
let statusbar = statusbars.create(120, 6, StatusBarKind.Energy)
statusbar.setColor(5, 10)
statusbar.setBarBorder(2, 1)
statusbar.bottom = 115
myBall.variablePower(statusbar, 30, 100)
carnival.startCountdownGame(40000, carnival.WinTypes.Score, effects.confetti)
forever(function on_forever() {
    
    projectile = sprites.createProjectileFromSide(assets.image`
        target
        `, 50, 0)
    projectile.bottom = 56
    projectile.setKind(SpriteKind.Enemy)
    pause(randint(500, 2000))
})
