// <div className="potato" id="hakuna"> Hakuna Matata </div>

/**
 * this function returns true if the jsx is valid and false if otherwise
 * @param {string} jsx jsx we want to validate
 */
function checkIsValidJSX(jsx = '') {
  const isFirstTagHasAnElement = jsx[0] === '<' && jsx[1] !== ' ';
  jsx.c
}

function convertJSX(jsx = '') {
  debugger;
  const trimmedJSX = jsx.trim();
  const jsxAttributes = {};

  const tagName = trimmedJSX.slice(1, trimmedJSX.indexOf(' '));
  // const firstOpenTag = trimmedJSX.indexOf('<');
  console.log('🚀 ~ convertJSX ~ tagName:', tagName);
  const openTag = trimmedJSX.slice(0, trimmedJSX.indexOf('>'));
  const splittedJSX = openTag.split(' ');

  splittedJSX.forEach((value, index) => {
    if (index === 0) {
      return;
    };

    let [attributeKey, attributeValue] = value.split('=');

    jsxAttributes[attributeKey] = attributeValue.replaceAll('"', '');
  })

  console.log('jsxAttributes: ', jsxAttributes)
}

function handleSubmit(event) {
  event.preventDefault();

  const jsx = document.getElementById("jsx").value;
  console.log(jsx);
  convertJSX(jsx);
  // const contentContainer = document.getElementById("content-container");
  // contentContainer.innerHTML = jsx;
}
