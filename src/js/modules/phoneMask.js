/* Маска для поля телефон (защита от "дурака") подмена +7 - 8 */
const inputPhones = document.querySelectorAll('input[type=tel]');

/* Функция для автозаполнения поля  */
function phoneMask(str) { 
  let outputStr = '';
  const strNum = str.replace(/[^0-9]/gim, '');

  const literalPattern = /[0*]/;
  const numberPattern = /[0-9]/;

  const mask = ['+7 (000) 000 - 0000', '8 (000) 000 - 0000'];
  const maskType = 0;
  const maxLength = 19;

  if (strNum.length >= 1 && strNum[0] == 8) {
    str = str.replace(/^8/, '7');
  }

  for (let strIndex = 0, maskIndex = 0; maskIndex < mask[maskType].length;) {
    if (maskIndex >= str.length) break;

    if (
      mask[maskType][maskIndex] == '0' &&
      str[strIndex].match(numberPattern) == null
    )
      break;

    while (mask[maskType][maskIndex].match(literalPattern) == null) {
      if (str[strIndex] == mask[maskType][maskIndex]) break;

      outputStr += mask[maskType][maskIndex++];
    }

    outputStr += str[strIndex++];
    maskIndex++;
  }

  return {
    str: outputStr,
    maxLength: maxLength,
    curLength: str.replace(/[^0-9]/gim, '').length,
  };
}

if(inputPhones.length > 0) {
  inputPhones.forEach(input => {
    input.addEventListener('input', ()=> {
      const phoneMaskOutput = phoneMask(input.value);
      input.value = phoneMaskOutput.str;
    });
  });
}