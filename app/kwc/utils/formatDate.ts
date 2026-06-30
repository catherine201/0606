type DateInput = Date | number | string;

const TOKEN_MAP: Record<string, (date: Date) => string> = {
    'YYYY': (date) => String(date.getFullYear()),
    'MM': (date) => String(date.getMonth() + 1).padStart(2, '0'),
    'DD': (date) => String(date.getDate()).padStart(2, '0'),
    'HH': (date) => String(date.getHours()).padStart(2, '0'),
    'mm': (date) => String(date.getMinutes()).padStart(2, '0'),
    'ss': (date) => String(date.getSeconds()).padStart(2, '0')
};

const TOKEN_PATTERN = /YYYY|MM|DD|HH|mm|ss/g;

function toDate(input: DateInput): Date {
    if (input instanceof Date) {
        return input;
    }
    return new Date(input);
}

export function formatDate(input: DateInput, format = 'YYYY-MM-DD HH:mm:ss'): string {
    const date = toDate(input);

    if (Number.isNaN(date.getTime())) {
        throw new Error('Invalid date input');
    }

    return format.replace(TOKEN_PATTERN, (match) => TOKEN_MAP[match](date));
}

export default formatDate;
