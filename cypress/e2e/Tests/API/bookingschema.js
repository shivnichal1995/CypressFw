module.exports = {
    type: 'object',
    required: ['bookingid', 'booking'],
    properties: {
        bookingid: { type: 'number' },
        booking: {
            type: 'object',
            required: [
                'firstname',
                'lastname',
                'totalprice',
                'depositpaid',
                'bookingdates'
            ]
        }
    }
}