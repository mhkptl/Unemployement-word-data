
/**
 * @class LoadData
 *
 * @description A class that loads and processes the data from the CSV file into Record objects and filters out incomplete years
 *
 * @private {Table} _table - The p5.js Table object containing the raw CSV data
 * @private {array} _records - An array of Record objects storing processed unemployment data
 */
class LoadData {

    constructor(table) {
        this._table = table;
        this._records = [];
    }

    /**
     * @name data
     *
     * @function
     * 
     * @access public
     *
     * @description Creates Record objects for each data point from the csv by looping 
     * through each row and extracting the year, month, and unemployment rates for each age group
     */
    data(){
        // array of age group column names that match the csv
        let ageGroupCols = [
            'Age 16-19',
            'Age 20-24',	
            'Age 25-34',
            'Age 35-44',
            'Age 45-54',
            'Age 55-64',
            'Age 65+'
           ];

        let ageGroupDisplay = [
            '16-19',
            '20-24',	
            '25-34',
            '35-44',
            '45-54',
            '55-64',
            '65+'
        ];

        // loop through each row to get data and catagorize it
        for (let r = 0; r < this._table.getRowCount(); r++) {
            let row = this._table.getRow(r); // get one row

            // gets the value in the column and turns it from a string to an int
            let year = int(row.getString('Year'));
            let monthName = row.getString('Month');
            let month = this._convertMonth(monthName); // converts month to a number

            if (this._validYear(year)) {
                
                // gets the rate for each age group in that month and year
                for (let group = 0; group < ageGroupCols.length; group++) {
                    let colName = ageGroupCols[group];
                    let displayName = ageGroupDisplay[group];
                    let rate = float(row.getString(colName));
                    // makes one new record with this info and adds it to the array of data points
                    let record = new Record(year, month, displayName, rate);
                    this._records.push(record);
                }
            }
        }
    }

    /**
     * @name _validYear
     *
     * @function
     * 
     * @access private
     *
     * @description A private method that checks if a year has complete data as only 
     * years 2009-2023 are considered valid (2008 and 2024 are incomplete).
     * 
     * @param {int} year - The year to validate
     * @returns {boolean} True if the year is between 2009 and 2023, false otherwise
     */
    _validYear(year) {
        if (year >= 2009 && year <= 2023) {
            return true;
        }
        else {
            return false;
        }
    }


    /**
     * @name getRecords
     *
     * @function
     * 
     * @access public
     *
     * @description Gets all Record objects for a specific year and month.
     * 
     * @param {int} year - The year to find
     * @param {int} month - The month to find
     * @returns {array} An array of Record objects matching the year and month
     */
    getRecords(year, month) {
        let results = []; //list of possible matches

        for(let record of this._records) {
            if (record.year === year && record.month === month) {
                results.push(record);
            }
        }

        return results;
    }

    /**
     * @name getYears
     *
     * @function
     * 
     * @access public
     *
     * @description Gets all unique years from the dataset without duplicates
     * 
     * @returns {array} A sorted array of years (in increasing order)
     */
    getYears() {
        let years = [];

        for (let i = 0; i < this._records.length; i++) {
            let year = this._records[i].year;
            
            // makes sure this year isnt already in the array
            if (!years.includes(year)) {
                years.push(year);
            }
        }

        years.sort();
        return years;
    }

    /**
     * @name getAgeGroup
     *
     * @function
     * 
     * @access public
     *
     * @description Gets all unique age groups from the dataset without duplicates
     * 
     * @returns {array} An array of age group strings
     */
    getAgeGroup() {
        let groups = [];

        for (let i = 0; i < this._records.length; i++) {
            let ageGroup = this._records[i].ageGroup;
            
            if (!groups.includes(ageGroup)) {
                groups.push(ageGroup);
            }
        }

        return groups;
    }

    /**
     * @name _convertMonth
     *
     * @function
     * 
     * @access private
     *
     * @description A private method that converts month names to numbers.
     * 
     * @param {string} name - The month name
     * @returns {int} The month number
     */
    _convertMonth(name) {
        const months = {
          'January': 1, 'February': 2, 'March': 3, 'April': 4,
          'May': 5, 'June': 6, 'July': 7, 'August': 8,
          'September': 9, 'October': 10, 'November': 11, 'December': 12
        };
        return months[name];
    }
}