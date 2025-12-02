import { parseISO, format } from 'date-fns';
import PropTypes from 'prop-types';


export default function DateFormat({ dateString }) {
    const date = parseISO(dateString);
    return <time dateTime={dateString}>{format(date, 'LLLL d, yyyy')}</time>;
}

Date.propTypes = {
  dateString: PropTypes.checkPropTypes.isRequired,
};