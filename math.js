/* Sarkpont math: KaTeX-powered rendering for article bodies and admin previews. */
(()=>{'use strict';
 const delimiters=[
 {left:'$$',right:'$$',display:true},
 {left:'\\[',right:'\\]',display:true},
 {left:'\\(',right:'\\)',display:false},
 ];
 function render(root){
  if(!root || !window.renderMathInElement) return false;
  try {window.renderMathInElement(root,{delimiters,throwOnError:false,strict:'warn',trust:false,errorColor:'#ba2d2d',ignoredTags:['script','noscript','style','textarea','pre','code']});return true}
  catch(err){console.warn('Sarkpont: sikertelen képletrajzolás',err);return false}
 }
 window.SarkpontMath={render};
 document.querySelectorAll('.articlebody,.math-block').forEach(render);
})();
