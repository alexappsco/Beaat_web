import * as Yup from 'yup';

type Translate = (key: string) => string;

export const createLoginSchema = (t: Translate) =>
  Yup.object({
    identifier: Yup.string().required(t('required')),
    password: Yup.string().required(t('required')).min(8, t('passwordMin')),
    remember: Yup.boolean().required(),
  });

export const createRegisterSchema = (t: Translate) =>
  Yup.object({
    name: Yup.string().required(t('required')),
    phone: Yup.string().required(t('required')),
    email: Yup.string()
      .transform((value) => (value === '' ? undefined : value))
      .email(t('emailInvalid'))
      .optional(),
    inviteCode: Yup.string().optional(),
    password: Yup.string().required(t('required')).min(8, t('passwordMin')),
    acceptTerms: Yup.boolean().required(t('termsRequired')).oneOf([true], t('termsRequired')),
    acceptOffers: Yup.boolean().required(),
  });

export const createForgotPasswordSchema = (t: Translate) =>
  Yup.object({
    identifier: Yup.string().required(t('required')),
  });

export const createResetPasswordSchema = (t: Translate) =>
  Yup.object({
    password: Yup.string().required(t('required')).min(8, t('passwordMin')),
    confirmPassword: Yup.string()
      .required(t('required'))
      .oneOf([Yup.ref('password')], t('passwordMatch')),
  });
