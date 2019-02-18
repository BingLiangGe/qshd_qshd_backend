import React, { Component } from 'react';
import { Button, Input, Modal, message } from 'antd';
import { download } from '../../utils/browser';
import vehicleList from '../../services/vehicleList';
import { isSuccess } from '../../configs/error';
const { downloadTemCar, downloadTemUser, importDeviceCar, importDeviceUser } = vehicleList;

const styles = {
	input: {
        width: '40%',
        margin: '10px 20px 10px 0px',
	},
};

class ImportPage extends Component {
	state = {
		loaded: 0,
		fileName: ''
	}
	uploading = false
	downloading = false

	onFileChange = async (ev) => {
		const file = this.file.files[0];
		this.setState({ file, fileName: file.name, ev });
	}

	unloadTemp = async () => {
		// 上传
		const { onCancel, pageType, dispatch } = this.props;
		const { file, fileName, ev } = this.state;
		if (this.uploading || !file || !fileName) return;
		this.uploading = true;
		this.setState({ isUploading: true });
		const res = await ( pageType === 1 ? importDeviceCar : importDeviceUser)(file, () => {});
		this.uploading = false;
		this.setState({ isUploading: false });
		if (isSuccess(res)) {
			message.success('上传成功');
			if (ev.target) ev.target.value = '';
			this.setState({ file: undefined, fileName: '' });
			onCancel(true);
			pageType === 1 && dispatch({
				type: "vehicleList/query",
				payload: {

				}
			})
		}
	}

	downloadTemp = async () => {
		const { pageType } = this.props
		if (this.downloading) return;
		this.downloading = true;
		this.setState({ loaded: 0 });
		const res = await ( pageType === 1 ? downloadTemCar : downloadTemUser )(e => {
			this.setState({ loaded: parseInt(e.loaded / 1024) });
		});
		this.downloading = false;
		this.setState({ loaded: 0 });
		if (res.data.type === 'application/json') {
			const reader = new FileReader();
			reader.onload = (e) => isSuccess(JSON.parse(e.target.result));
			reader.readAsText(res.data);
		} else download(res.data, '模板.xls');
	}
	
	render() {
        const { loaded, fileName, isUploading } = this.state;
		const { visible, onCancel } = this.props;
		return (
            <Modal
				title="导入设备"
				visible={visible}
				onOk={this.unloadTemp}
				confirmLoading={isUploading}
				onCancel={onCancel}
            >
                <div>
                    <h3>请选择导入文件：</h3>
                    <div>
                        <Input style={styles.input} value={fileName} placeholder="选择文件" />
                        <Button icon="search" type="primary" onClick={() => this.file.click()} >浏览</Button>
                        <input type="file" onChange={this.onFileChange} style={{ display: 'none' }} ref={d => this.file = d} />
                    </div>
                    <Button icon="download" type="primary" onClick={this.downloadTemp}>{!loaded ? '下载导入模版' : `已下载${loaded}k`}</Button>
                </div>
            </Modal>
		);
	}
}

export default ImportPage;
