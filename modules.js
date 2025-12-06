const path = require ("path")
console.log(path);

//Q1
function log(){
console.log(__dirname);
console.log(__filename);
}
log()

//Q2
function getFileName(FilePath){
 return path.basename(FilePath)
}
console.log(getFileName("/user/files/report.pdf"));

//Q3
function pathFromObject (object){
    return path.format(object)
}

object={
 root: 'C:\\',
  dir: 'C:\\Users\\Hello\\Desktop\\Route',
  base: 'Assignment 2',
  ext: '',
  name: 'Assignment 2'
}
console.log(pathFromObject(object));

//Q4
function extension (fileName){
 return path.extname(fileName)
}
console.log(extension("/docs/readme.md"));

//Q5
function GetName(PName){
    return{ 
      name: path.basename(PName)
      , ext : path.extname(PName)
    }
}
console.log(GetName("/home/app/main.js"));

//Q6
function check(pathName){
    return path.isAbsolute(pathName)
}
console.log(check("/home/user/file.txt"));

//Q7
function joinSegment(...segment){
    return path.join(...segment)
}
console.log(joinSegment("src","components", "App.js"));

//Q8
function resolvePath(relativePath) {
    return path.resolve(relativePath);
}

console.log(resolvePath("./index.js"));

//Q9
function TwoPath(path1, path2){
    return path.join(path1, path2)
}
console.log(TwoPath("/folder1", "folder2/file.txt"));

//Q10
const fs = require("fs");


// function deleteFile(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.log("Error deleting the file:", err.message);
//         } else {
//             console.log(`The ${path.basename(filePath)} is deleted.`);
//         }
//     });
// }

// deleteFile("/path/to/file.txt");

//Q11
/*
function createFolder(folderName) {
    fs.mkdirSync(folderName);
    console.log("Success");
}

createFolder("newFolder");
*/

//Q12
// const {EventEmitter} = require ('events')
// const events = new EventEmitter()
// events.on("start",()=>{
//     console.log("Welcome event triggered!");
    
// })
// events.emit("start")

//Q13

const {EventEmitter} = require ('events')
const events = new EventEmitter()
events.on("login",(user)=>{
    console.log(`user logged in: ${user} `);
    
})
events.emit ("login","Ahmed")

//Q14


function readFileSync(filePath) {
    const content = fs.readFileSync(filePath, "utf8"); 
    console.log(`The file content => "${content}"`);
}

fs.readFileSync("./notes.txt");

//15

function writeAsyncFile(filePath, content) {
    fs.writeFile(filePath, content, "utf8", (err) => {
        if (err) {
            console.log("Error writing to file:", err.message);
        } else {
            console.log("File written successfully!");
        } });
}

writeAsyncFile("./async.txt", "Async save");

//16

function dirExists(path) {
    return fs.existsSync(path); }

console.log(dirExists("./notes.txt"));

//17
const os = require("os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());
