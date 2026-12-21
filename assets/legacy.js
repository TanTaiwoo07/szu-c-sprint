// The original course used hashes at the root, including bookmarks to individual problems.
(()=>{
 function redirect(){
   if(/^#(?:home|learn|solve|guide|miss|q|sheet|bridge|exam|progress)(?:\/|$)/.test(location.hash)){
     location.replace(new URL('./c/'+location.search+location.hash,location.href));
   }
 }
 redirect();
 addEventListener('hashchange',redirect);
})();
