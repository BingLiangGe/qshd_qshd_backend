import React, { Component } from 'react';
import { Button, Input, Modal, message } from 'antd';
import { download } from '../utils/browser';
import DMSbatteryList from '../services/DMSbatteryList';
import { isSuccess } from '../configs/error';
const { downloadTemBatteryAdd, importDeviceBatteryAdd, downloadTemBatteryBack, importDeviceBatteryBack } = DMSbatteryList;
import * as XLSX from 'xlsx';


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

        const files = this.file.files
        const fileReader = new FileReader();
        fileReader.onload = event => {
            try {
                const { result } = event.target;
                const workbook = XLSX.read(result, { type: 'binary' });
                let data = [];
                let newSheet = []
                for (const sheet in workbook.Sheets) {
                    if (workbook.Sheets.hasOwnProperty(sheet)) {
                        newSheet = workbook.Sheets[sheet]
                        const newArr = XLSX.utils.sheet_to_json(newSheet)
                        data = newArr
                        break; // 如果只取第一张表，就取消注释这行
                    }
                }
                this.props.putExcelMsg({ ExcelArr: data, newSheet })
            } catch (e) {
                console.log(e);
                message.error('文件类型不正确');
                return;
            }
        };
        fileReader.readAsBinaryString(files[0]);

        // if (this.uploading || !file || !fileName) return;
        // this.uploading = true;
        // this.setState({ isUploading: true });
        // const res = await (ctrlType === 1 ? importDeviceBatteryAdd : importDeviceBatteryBack)(file, () => { });
        // this.uploading = false;
        // this.setState({ isUploading: false });
        // if (isSuccess(res)) {
        // 	message.success(titleName);
        // 	if (ev.target) ev.target.value = '';
        // 	this.setState({ file: undefined, fileName: '' });
        // 	onCancel(true);
        // }

    }

    downloadTemp = async () => {
        const { exportApi } = this.props;
        if (this.downloading) return;
        this.downloading = true;
        this.setState({ loaded: 0 });
        const res = await exportApi(e => {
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
        const { visible, onCancel, ctrlType, titleName } = this.props;
        return (
            <Modal
                title={titleName}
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
                        <input type="file" onChange={this.onFileChange} accept='.xlsx,.xls' style={{ display: 'none' }} ref={d => this.file = d} />
                    </div>
                    <Button icon="download" type="primary" onClick={this.downloadTemp}>{!loaded ? '下载导入模版' : `已下载${loaded}k`}</Button>
                </div>
            </Modal>
        );
    }
}

export default ImportPage;
