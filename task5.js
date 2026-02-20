
function cleanUsername(name) {
  let cleaned = name.trim();
  cleaned = cleaned.toLowerCase();
  cleaned = cleaned.replace(/ +/g, "_");
  return cleaned;
}


function validateUsername(name) {
 
  if (name.length < 5 || name.length > 20) {
    return false;
  }


  let firstChar = name.charAt(0);
  if (!(firstChar >= "a" && firstChar <= "z")) {
    return false;
  }

 
  for (let i = 0; i < name.length; i++) {
    let ch = name.charAt(i);
    if (
      !(
        (ch >= "a" && ch <= "z") ||
        (ch >= "0" && ch <= "9") ||
        ch === "_"
      )
    ) {
      return false;
    }
  }

  return true;
}


let input = " AHMAD_kHan123 ";
let cleanedName = cleanUsername(input);

console.log(cleanedName); 
console.log(validateUsername(cleanedName)); 