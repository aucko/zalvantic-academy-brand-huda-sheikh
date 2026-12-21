const form=document.querySelector('#application-form');
if(form){
 form.addEventListener('submit',(event)=>{
  event.preventEvent?.();
  event.preventDefault();
  const fields=[...form.querySelectorAll('[required]')];
  let valid=true;
  fields.forEach((field)=>{
   const pass=field.value.trim() && (field.type!=='email'||field.checkValidity());
   field.classList.toggle('field-error',!pass);
   if(!pass) valid=false;
  });
  form.querySelector('.form-status').textContent=valid?'Application ready. Thank you for applying!':'Please complete every field correctly.';
 });
}
