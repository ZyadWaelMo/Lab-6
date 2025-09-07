const Rectangle = function(width, height) {
    this.width = width
    this.height = height
}
Rectangle.prototype.getArea = function(){
    return `Area of rectangle = ${this.width*this.height}`
}
Rectangle.isSquare = function(rectangle){
        if (rectangle.width === rectangle.height) {
            return "It is square"
        }else{
            return "It is not square"
        }
    }
let rect1 = new Rectangle(5,9)
let rect2 = new Rectangle(6,6)

console.log(rect1.getArea())
console.log(Rectangle.isSquare(rect1))


console.log(rect2.getArea())
console.log(Rectangle.isSquare(rect2))