const a = 5;
const arr = [1, 2, 3];
a = 10; // sẽ gây lỗi vì const không cho phép thay đổi giá trị
arr.push(4); // hợp lệ vì mảng có thể thay đổi nội dung

console.log("mảng",arr); 
