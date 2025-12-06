import React, { useMemo } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import SectionHeader from './SectionHeader';
import EntriesForm from './EntriesForm';

export default function SectionForm({
	activeSection,
	formRef,
	saveSection,
	saving,
}) {
	// build initial entries memoized to avoid impure Date.now calls directly during render
	const defaultValues = useMemo(() => {
		if (
			activeSection &&
			Array.isArray(activeSection.entries) &&
			activeSection.entries.length
		) {
			return {
				entries: activeSection.entries.map((entry, i) => {
					const base = { entryId: entry.id ?? `entry-${i}` };
					for (const f of activeSection.fields) {
						base[f.key] = entry.values ? entry.values[f.key] ?? '' : '';
					}
					return base;
				}),
			};
		}
		// single blank entry (pure, deterministic id)
		const blank = { entryId: `blank-0` };
		for (const f of activeSection.fields) blank[f.key] = '';
		return { entries: [blank] };
	}, [activeSection]);

	const { control, register, handleSubmit, formState, setValue } = useForm({
		defaultValues,
		mode: 'onChange',
	});
	const { errors } = formState;
	const { fields, append, remove } = useFieldArray({
		control,
		name: 'entries',
	});

	function addEntry() {
		const id = `entry-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
		const obj = { entryId: id };
		for (const f of activeSection.fields) obj[f.key] = '';
		append(obj);
	}

	function removeEntry(index) {
		remove(index);
		if (fields.length <= 1) {
			// ensure at least one blank entry remains
			const id = `blank-${Date.now()}`;
			const obj = { entryId: id };
			for (const f of activeSection.fields) obj[f.key] = '';
			append(obj);
		}
	}

	function getValidationRules(field) {
		const rules = {};
		if (field.variant === 'badge') return rules;
		
		// Skip required validation for upload fields since they handle their own validation
		if (field.action === 'upload') {
			return rules;
		}
		
		rules.required = `${field.label} is required`;
		if (field.type === 'url') {
			rules.validate = (v) => {
				try {
					new URL((v ?? '').toString());
					return true;
				} catch {
					return `${field.label} must be a valid URL`;
				}
			};
		}
		if (field.type === 'tel' || /phone|number/.test(field.key)) {
			rules.validate = (v) =>
				(v ?? '').toString().replace(/\D/g, '').length >= 6 ||
				`${field.label} must be a valid phone number`;
		}
		if (/email/.test(field.key)) {
			rules.pattern = {
				value: /^\S+@\S+\.\S+$/,
				message: `${field.label} must be a valid email`,
			};
		}
		return rules;
	}

	// submit handler uses react-hook-form values and passes them to parent saveSection
	const onSubmit = (data) => {
		console.log('Form submitted with data:', data);
		
		// data.entries is an array of objects like { entryId, field1, field2 }
		const payloadEntries = data.entries.map((e) => {
			const values = {};
			for (const f of activeSection.fields) values[f.key] = e[f.key] ?? '';
			return { id: e.entryId, values };
		});
		
		console.log('Payload entries:', payloadEntries);
		
		// call parent's saveSection providing form values
		saveSection && saveSection(null, { entries: payloadEntries });
	};

	return (
		<section className='flex-1 rounded-lg bg-[#FFFFFF] p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] relative'>
			<SectionHeader description={activeSection.description} onAdd={addEntry} />
			<EntriesForm
				activeSection={activeSection}
				control={control}
				register={register}
				handleSubmit={handleSubmit}
				onSubmit={onSubmit}
				fields={fields}
				errors={errors}
				removeEntry={removeEntry}
				saving={saving}
				formRef={formRef}
				getValidationRules={getValidationRules}
				setValue={setValue}
			/>
		</section>
	);
}