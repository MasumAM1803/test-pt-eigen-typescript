function reverseString(str) {
  let arrayNumber = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"]
  let joinStr = ""
  let strRev = ""
  let tempNumber = ""
  for (let i = str.length - 1; i >= 0; i--) {
    if(arrayNumber.includes(str[i]) === true) {
      tempNumber += str[i];
    } else {
      strRev += str[i];
    }
  }
  joinStr = strRev + tempNumber;
  console.log(joinStr);
}

function longestSentence(txt) {
  let splittedSentence = txt.split(" ")
  let result = splittedSentence[0]
  splittedSentence.forEach((text, index) => {
    console.log(splittedSentence[index].length)
    if(splittedSentence.length !== index+1) {
      if(splittedSentence[index+1].length < result.length) {
        result = result
      } else {
        result = splittedSentence[index+1]
      }
    } else {
      if(splittedSentence[index-1].length < result.length) {
        result = result
      } else {
        result = splittedSentence[index-1]
      }
    }
  })
  console.log(result)
}

function wordMatches(inputs, queries) {
  let output = [];
  let count = 0;
  queries.forEach((query, queryIndex) => {
    inputs.forEach((input, inputIndex) => {
      if (query === input) {
        count = count + 1;
      }
    })
    output.push(count)
    count = 0;
  });
  console.log(output)
}

// Function call
// reverseString("NEGIE1");
// longestSentence("Saya sangat senang mengerjakan soal algoritma")
let input = ['xc', 'dz', 'bbb', 'dz']
let query = ['bbb', 'ac', 'dz']
wordMatches(input, query)