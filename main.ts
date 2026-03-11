radio.onReceivedNumber(function (receivedNumber) {
    if (num == receivedNumber) {
        b = 100
    }
})
input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    num += 1
    if (num > 3) {
        num = 0
    }
})
input.onButtonEvent(Button.B, input.buttonEventClick(), function () {
    send_number += 1
    if (send_number > 3) {
        send_number = 0
    }
    radio.sendNumber(send_number)
})
let b = 0
let send_number = 0
let num = 0
radio.setGroup(1)
num = 0
send_number = 0
basic.forever(function () {
    b += -3
    if (b < 0) {
        b = 0
    }
    if (num == 0) {
        basic.setLedColors(0xff0000, 0xff0000, 0xff0000, b)
    }
    if (num == 1) {
        basic.setLedColors(0x00ff00, 0x00ff00, 0x00ff00, b)
    }
    if (num == 2) {
        basic.setLedColors(0x00ffff, 0x00ffff, 0x00ffff, b)
    }
    if (num == 3) {
        basic.setLedColors(0xffff00, 0xffff00, 0xffff00, b)
    }
})
