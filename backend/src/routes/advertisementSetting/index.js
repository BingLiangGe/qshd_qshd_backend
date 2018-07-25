/**
 * 广告页面
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Button, Row, Col, Form, Input, Switch, Upload, Icon, message } from 'antd';
import { getVersion } from '../../utils/request';
import { isSuccess } from '../../configs/error';
import { advertisementDetail, api } from '../../services/advertisementSetting';
const FormItem = Form.Item;
import axios from 'axios';


const styles = {
	back: {
		marginLeft: '1em'
	},
	bv: {
		padding: '0 1em',
		textAlign: 'right',
		float: 'right'
	},
	hed: {
		borderBottom: '1px solid #eee',
		paddingBottom: '20px',
		color: 'rgba(0, 0, 0, 0.65)'
	},
	form: {
		padding: '40px 20px 15px 40px'
	},
	uploadPreview: {
		width: '150px',
		height: '100px',
		border: '1px dashed rgba(0,0,0,0.2)',
		textAlign: 'center',
		lineHeight: '100px',
		fontSize: '40px',
		color: '#909090',
		cursor: 'pointer',
	},
	image: {
		width: '100%',
		height: '100%',
	},
};

class Detail extends Component {
	constructor(props, context) {
		super(props, context);
		this.state = {};
	}

	async componentWillMount() {
        const res = await advertisementDetail({});
        if (isSuccess(res)) {
            if (res.data) {
                const { picture, url, showTime } = res.data;
                this.setState({ avatarUrl: picture });
                const { setFieldsValue } = this.props.form;
                setFieldsValue({ url, showTime });
            }
        }
    }

	onAvatarChange = (file) => {
		this.getBase64(file, imageUrl => this.setState({
			avatarUrl: imageUrl,
			avatarFile: file,
		}));
    }
	getBase64(img, callback) { // 获取图片展示的url
		const reader = new FileReader();
		reader.addEventListener('load', () => callback(reader.result));
		reader.readAsDataURL(img);
	}
	pushImg = async () => {
        const { form } = this.props;
        form.validateFields(async (err, values) => {
            if (err) return;
			const { avatarFile, avatarUrl } = this.state;
			if (!avatarUrl) {
				message.warning('请选择广告图片');
				return;
			}
            const formData = new FormData();
            avatarFile ? formData.append('file', avatarFile) : '';
            formData.append('showTime', values.showTime);
            formData.append('url', values.url);
            const Authorization = localStorage.getItem('access_token');
			const res = await axios.post(api.advertisementAdd, formData, { headers: {
				Authorization,
				Version: getVersion(api.advertisementAdd)
			} });
            if (isSuccess(res.data)) message.success('发布广告图片成功');
        });
    }

	render() {
		const { id } = this.props.params;
		const { getFieldDecorator } = this.props.form;
        const { avatarUrl } = this.state;
		return (
			<div className="content-inner">
				<div style={styles.hed}>
					<h2>
                        广告图片设置
						<div style={styles.bv}>
							<Button type="primary" style={styles.back} onClick={this.pushImg}>提交</Button>
						</div>
					</h2>
				</div>
				<div style={styles.form}>
					<Form>
						<Row>
							<FormItem label="广告图片" required>
								<Upload beforeUpload={this.onAvatarChange} showUploadList={false} customRequest={() => {}}>
									<div style={styles.uploadPreview}>
										{avatarUrl ? (<img src={avatarUrl} style={styles.image} />) : <Icon type="plus" />}
									</div>
									<p style={{ paddingTop: '10' }}>建议选择300*200尺寸的图片，类型：jpg、png</p>
								</Upload>
							</FormItem>
						</Row>
                        <Row>
							<FormItem label="广告图片展示时间" required>
								{getFieldDecorator('showTime', {
									rules: [
                                        { required: true, message: '请填写时间' },
                                        {
                                            pattern: /^[0-9]{0,}$/,
                                            message: '只能输入数字'
                                        },
									],
								})(
									<Input style={{ width: '15%' }} />
								)}
							</FormItem>
						</Row>
                        <Row>
							<FormItem label="广告图片跳转连接" required>
								{getFieldDecorator('url', {
									rules: [
										{ required: true, message: '请填写连接' }
									],
								})(
									<Input style={{ width: '60%' }} />
								)}
							</FormItem>
						</Row>
					</Form>
				</div>
			</div>
		);
	}
}

Detail.propTypes = {

};
const DetailForm = Form.create()(Detail);

export default connect(() => ({ }))(DetailForm);
