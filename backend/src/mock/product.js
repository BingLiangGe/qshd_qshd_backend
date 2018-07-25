const config = require('../configs/config');
const { apiPrefix } = config;

module.exports = {

	[`POST ${apiPrefix}/sys/product/list`](req, res) {
		const { username, password } = req.body.data;

		res.json({ success: true, message: 'Ok', code: '200', data: '{}' });
	},
};
