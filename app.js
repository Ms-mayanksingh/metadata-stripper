function sizeKb(size){
    size = (size*10)/1024;
    size = Math.round(size)/10;
    return size;
}

function validFile(file){
    if(!file) {return;}
    currFile = file;
    cleanBlob = null;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    cleanDownload.classList.add('hidden');
    compare.innerHTML = ``;
    if(allowedTypes.includes(file.type)){
        showFileInfo(file);
        showImage(file);
        readExif(file);
        return;
    }   
    info.innerHTML = `Error: file is not png or jpeg format`;
    dimensions.innerHTML = ``;
    img.removeAttribute('src');
    exif.innerHTML = ``;
}

function showFileInfo(file){
    const size = sizeKb(file.size);
    info.innerText = `name: ${file.name} |type: ${file.type} |size: ${size}KB`;
}

function showImage(file){
    if(imgUrl !== null){
        URL.revokeObjectURL(imgUrl);
    }
    imgUrl = URL.createObjectURL(file);
    img.src = imgUrl;
}

function handleFileChange(){
    const file = input.files[0];
    validFile(file);
}

function handleDrag(e){
    e.preventDefault();
    dropZ.classList.add('drag-over');
}

function handleDrop(e){
    e.preventDefault();
    dropZ.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    validFile(file);
}

// function makeList(data){
//     let str = '';
//     for(const key in data){
//         str += `<li>${key} : ${data[key]}</li>`;
//     }
//     return str;
// }

function makeList(data){
    let str = '';
    for(const key in data){
        const li = document.createElement('li');
        li.innerText = `${key} : ${data[key]}`;
        str += li.outerHTML;
    }
    return str;
}

function showExif(exifData){
    if(Object.keys(exifData).length === 0){
        exif.innerHTML = `<li> No metadata found </li>`;
    }
    else{
        exif.innerHTML = makeList(exifData);
    }     
}

async function readExif(file){
    exif.innerHTML = `<li> Reading metadata... </li>`;
    try{
        const data = await exifr.parse(file);
        if(file === currFile){
            showExif(data || {});
        }
    }
    catch(er){
        if(file === currFile){
            console.log(er);
            exif.innerHTML = `<li> Error reading metadata </li>`;
        }
    }
}

function stripMetadata(){
    if(img.naturalWidth === 0){
        compare.innerText = `Error: no image loaded`;
    } 
    else{
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        ctx.drawImage(img,0,0);
        const uncleanFile = currFile;
        canvas.toBlob((b)=>{
            if(uncleanFile !== currFile){
                return;
            }
            if(b !== null){
                cleanBlob = b;
                let change = 'bigger';
                let percent = (cleanBlob.size - currFile.size)/currFile.size * 100;
                percent = Math.round(percent*10)/10;
                if(percent < 0){
                    change = 'smaller';
                    percent = -percent;
                }
                compare.innerText = `BEFORE: ${sizeKb(currFile.size)}KB | AFTER: ${sizeKb(cleanBlob.size)}KB | ${percent}% ${change}`;
                if(downloadUrl !== null){
                    URL.revokeObjectURL(downloadUrl);
                }
                downloadUrl = URL.createObjectURL(cleanBlob);
                cleanDownload.href = downloadUrl;
                cleanDownload.download = `cleaned_${currFile.name}`;
                cleanDownload.classList.remove('hidden');   
            }
        },currFile.type,0.92);
    }
}

let currFile = null;
let cleanBlob = null;
let downloadUrl = null;
let imgUrl = null;

const info = document.querySelector('.js-file-info');
const input = document.querySelector('.js-file-input');
const dropZ = document.querySelector('.js-drop');
const img = document.querySelector('.js-image');
const dimensions = document.querySelector('.js-dimensions');
dropZ.addEventListener('dragover',handleDrag);
dropZ.addEventListener('drop',handleDrop);
dropZ.addEventListener('dragleave',()=>{dropZ.classList.remove('drag-over');});
img.addEventListener('load',()=>{dimensions.innerHTML = `${img.naturalWidth} x ${img.naturalHeight}`;});
const allowedTypes = ['image/png','image/jpeg'];
const exif = document.querySelector('.js-exif');
const canvas = document.querySelector('.js-canvas');
const ctx = canvas.getContext('2d');
const compare = document.querySelector('.js-compare');
const cleanDownload = document.querySelector('.js-download');




