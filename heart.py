import turtle

pen = turtle.Turtle()
pen.color("red")
pen.begin_fill()
pen.left(140)
pen.forward(113)

# Draw left curve
for i in range(200):
    pen.right(1)
    pen.forward(1)

pen.left(120)

# Draw right curve
for i in range(200):
    pen.right(1)
    pen.forward(1)

pen.forward(112)
pen.end_fill()
turtle.done()