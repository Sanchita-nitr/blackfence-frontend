import React, { useEffect, useMemo, useRef } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import FieldRow from './FieldRow';
import { Navigate, useNavigate } from 'react-router-dom';

export default function EntriesForm({
	activeSection,
	control,
	register,
	handleSubmit,
	onSubmit,
	fields,
	errors,
	removeEntry,
	saving,
	formRef,
	getValidationRules,
	setValue, // Add this prop
}) {
	const containerRef = useRef(null);
	const usesExternal = Boolean(register);

	// If parent didn't supply RHF methods, create them locally
	const local = useMemo(() => {
		if (usesExternal) return null;
		const defaultValues = {
			entries: (activeSection?.entries || []).length
				? activeSection.entries.map((entry, i) => {
						const base = { entryId: entry.id ?? `entry-${i}` };
						for (const f of activeSection.fields)
							base[f.key] = entry.values ? entry.values[f.key] ?? '' : '';
						return base;
				  })
				: [
						activeSection.fields.reduce(
							(acc, f) => {
								acc[f.key] = '';
								return acc;
							},
							{ entryId: 'blank-0' }
						),
				  ],
		};
		const methods = useForm({ defaultValues, mode: 'onChange' });
		const { control: localControl } = methods;
		const {
			fields: localFields,
			append,
			remove,
		} = useFieldArray({ control: localControl, name: 'entries' });
		return { methods, localFields, append, remove };
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeSection, usesExternal]);

	useEffect(() => {
		if (!local) return;
		const root = containerRef.current;
		if (!root) return;
		const sectionEl =
			root.closest('div.p-4') ||
			root.closest('div.rounded-xl') ||
			root.parentElement;
		if (!sectionEl) return;
		const buttons = Array.from(sectionEl.querySelectorAll('button'));
		const addBtn = buttons.find((b) =>
			(b.textContent || '').trim().startsWith('+ Add')
		);
		if (!addBtn) return;
		const handler = () => {
			const id = `entry-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
			const obj = { entryId: id };
			for (const f of activeSection.fields) obj[f.key] = '';
			local.append(obj);
		};
		addBtn.addEventListener('click', handler);
		return () => addBtn.removeEventListener('click', handler);
	}, [local, activeSection]);

	// Choose which set of methods/props to use
	const formRegister = usesExternal ? register : local?.methods.register;
	const formHandleSubmit = usesExternal
		? handleSubmit
		: local?.methods.handleSubmit;
	const formFields = usesExternal ? fields : local?.localFields || [];
	const formErrors = usesExternal ? errors : local?.methods.formState.errors;
	const formRemove = usesExternal ? removeEntry : local?.remove;
	const formSetValue = usesExternal ? setValue : local?.methods.setValue;

	const navigate = useNavigate();

	async function handleLogoUpload(e, fieldKey, index) {
		const file = e.target.files?.[0];
		if (!file) return;

		try {
			const fd = new FormData();
			fd.append('logo', file);

			const res = await fetch(
				import.meta.env.VITE_REACT_URL ||
					'https://blackfence.test.saptanglabs.com/blackfence-api/profile/logo',
				{
					method: 'POST',
					body: fd,
				}
			);

			if (!res.ok) {
				const text = await res.text();
				throw new Error(text || 'Upload failed');
			}

			const uploadJson = await res.json();

			// Store the logo_id in the form field using setValue
			if (formSetValue) {
				formSetValue(`entries.${index}.${fieldKey}`, uploadJson.logo_id);
				console.log(
					`Logo uploaded successfully! ID: ${uploadJson.logo_id} stored at entries.${index}.${fieldKey}`
				);
			}

			alert('Logo uploaded successfully!');
		} catch (err) {
			console.error('Logo upload error:', err);
			alert(`Upload failed: ${err.message}`);
		}
	}

	return (
		<div ref={containerRef}>
			<form
				ref={formRef}
				onSubmit={
					formHandleSubmit
						? formHandleSubmit(async (data) => {
								await onSubmit?.(data);
						  })
						: (e) => e.preventDefault()
				}
			>
				<div className='space-y-4 overflow-y-auto max-h-[60vh] h-[60vh] '>
					{formFields.map((entry, index) => (
						<div key={entry.id} className='bg-[#F3F3F3] rounded-lg p-4'>
							<div className='flex justify-end mb-2'>
								<button
									type='button'
									onClick={() => formRemove && formRemove(index)}
									className='text-sm text-slate-500 hover:text-red-600'
									aria-label={`Remove entry ${entry.entryId || index}`}
								>
									🗑
								</button>
							</div>
							<div className='flex flex-col gap-4'>
								{activeSection.fields.map((field) => {
									if (field.action === 'upload') {
										return (
											<div
												key={`${entry.id}-${field.key}`}
												className='flex flex-col gap-2'
											>
												<label className='text-sm font-medium'>
													{field.label}
												</label>
												<input
													type='file'
													accept='image/*'
													onChange={(e) =>
														handleLogoUpload(e, field.key, index)
													}
													className='p-2 bg-white border rounded'
												/>
												<input
													type='hidden'
													{...(formRegister
														? formRegister(`entries.${index}.${field.key}`)
														: {})}
												/>
											</div>
										);
									}
									const name = `entries.${index}.${field.key}`;
									const rules = getValidationRules
										? getValidationRules(field)
										: {};
									const inputProps = formRegister ? formRegister(name) : {};
									const err = formErrors?.entries?.[index]?.[field.key];
									return (
										<FieldRow
											key={`${entry.id}-${field.key}`}
											field={field}
											value={entry[field.key]}
											inputProps={inputProps}
											error={err}
										/>
									);
								})}
							</div>
						</div>
					))}
				</div>

				<footer className='flex flex-wrap items-center justify-end gap-3 mt-8 '>
					<button
						type='button'
						className='px-4 py-3 text-sm font-semibold border rounded-lg bg-[#E4E4E4] text-[#797979] cursor-pointer'
					>
						Save as Draft
					</button>
					<button
						type='submit'
						disabled={saving}
						className='px-5 py-3 text-sm font-semibold text-white bg-[#1E64C8] rounded-lg cursor-pointer'
					>
						{saving ? 'Saving...' : activeSection.ctaLabel}
					</button>
				</footer>
			</form>
		</div>
	);
}
