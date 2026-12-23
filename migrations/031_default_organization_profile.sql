UPDATE organization_profile SET
  name=CASE WHEN name='' THEN 'MAXZEN IT SOLUTIONS' ELSE name END,
  address=CASE WHEN address='' THEN 'Tamil Nadu 637001, India' ELSE address END,
  gstin=CASE WHEN gstin='' THEN '33DNOPA5348R1ZE' ELSE gstin END,
  email=CASE WHEN email='' THEN 'info.maxzenitsolution@gmail.com' ELSE email END,
  phone=CASE WHEN phone='' THEN '91-90879 82464' ELSE phone END,
  logo=CASE WHEN logo='' THEN '/maxzen-logo.png' ELSE logo END
WHERE id=1;
