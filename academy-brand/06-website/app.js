const form=document.querySelector('#application-form');
if(form){
 form.addEventListener('submit',(event)=>{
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

const verifyForm=document.querySelector('#verify-form');
if(verifyForm){
 verifyForm.addEventListener('submit',(event)=>{
  event.preventDefault();
  const input=verifyForm.querySelector('[required]');
  const status=verifyForm.querySelector('.form-status');
  if(!input.value.trim()){
   input.classList.add('field-error');
   status.textContent='Enter a certificate ID.';
   return;
  }
  input.classList.remove('field-error');
  status.textContent='This is a valid demo credential format.';
 });
}
