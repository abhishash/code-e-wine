'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';
import { useCreateContactInfoMutation } from '@/lib/redux/features/contactApi';
import { toast } from '../ui/toast';

const serviceOptions = ['Humanoid robotics development', 'Advanced software development', 'Embedded systems', 'AI & intelligent systems', 'IoT solutions', 'Industrial automation', 'Hardware-software integration', 'Not sure yet'];
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least two characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z.string().trim().regex(/^[0-9+()\-\s]{7,20}$/, 'Enter a valid phone number.'),
  company: z.string().trim().min(1, 'Please enter your company name.'),
  service: z.string().min(1, 'Choose a service or select “Not sure yet”.'),
  budget: z.string(),
  projectDescription: z.string().trim().min(20, 'Please add a little more detail (at least 20 characters).'),
});
type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [createContact, { isLoading }] = useCreateContactInfoMutation();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', company: '', service: '', budget: '', projectDescription: '' },
  });

  const onSubmit = async (values: ContactFormData) => {
    try {
      const message = [
        values.projectDescription,
        `Company: ${values.company}`,
        `Service interested in: ${values.service}`,
        values.budget ? `Project budget: ${values.budget}` : '',
      ].filter(Boolean).join('\n\n');
      const result = await createContact({
        name: values.name, email: values.email, phone: values.phone,
        subject: `Project inquiry - ${values.service}`, message,
      }).unwrap();
      if (result.success) {
        setSubmitted(true);
        reset();
        toast.add({ type: 'success', title: 'Your project inquiry has been sent.' });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Please try again in a moment.';
      toast.add({ type: 'error', title: 'We could not send your message', description: message });
    }
  };

  const errorText = (key: keyof ContactFormData) => errors[key]?.message;
  return (
    <form className="cr-contact-form" id="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {submitted && <div className="cr-form-success" role="status"><CheckCircle2 aria-hidden="true" /> Thanks for reaching out. Your message is on its way.</div>}
      <div className="cr-form-row">
        <label>Full name<input autoComplete="name" placeholder="Your name" {...register('name')} />{errorText('name') && <small role="alert">{errorText('name')}</small>}</label>
        <label>Business email<input type="email" autoComplete="email" placeholder="you@company.com" {...register('email')} />{errorText('email') && <small role="alert">{errorText('email')}</small>}</label>
      </div>
      <div className="cr-form-row">
        <label>Phone number<input type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" {...register('phone')} />{errorText('phone') && <small role="alert">{errorText('phone')}</small>}</label>
        <label>Company name<input autoComplete="organization" placeholder="Company or organization" {...register('company')} />{errorText('company') && <small role="alert">{errorText('company')}</small>}</label>
      </div>
      <div className="cr-form-row">
        <label>Service interested in<select {...register('service')}><option value="" disabled>Select a capability</option>{serviceOptions.map(option => <option key={option}>{option}</option>)}</select>{errorText('service') && <small role="alert">{errorText('service')}</small>}</label>
        <label>Project budget <span className="cr-form-optional">OPTIONAL</span><select {...register('budget')}><option value="">Select a range</option><option>Under $10,000</option><option>$10,000 - $25,000</option><option>$25,000 - $50,000</option><option>$50,000+</option><option>To be determined</option></select></label>
      </div>
      <label>Project description<textarea rows={5} placeholder="What are you looking to build? Include goals, constraints, and the systems involved." {...register('projectDescription')} />{errorText('projectDescription') && <small role="alert">{errorText('projectDescription')}</small>}</label>
      <div className="cr-form-submit-row"><p>We&apos;ll use these details to understand your engineering challenge and respond with relevant next steps.</p><button className="cr-button cr-button-dark" type="submit" disabled={isLoading}>{isLoading ? <><LoaderCircle className="cr-spinner" /> Sending</> : <>Send project inquiry <ArrowUpRight aria-hidden="true" /></>}</button></div>
    </form>
  );
}
