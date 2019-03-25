import React, { Component } from 'react';
import { Upload, Button, Icon, message, } from 'antd';
// import reqwest from 'reqwest';

class AutoUpload extends Component {
    constructor(props) {
        super(props)
        this.state = {
            fileList: [],
            uploading: false,
        }
    }


    handleUpload = () => {
        const { fileList } = this.state;
        const formData = new FormData();
        fileList.forEach((file) => {
            formData.append('files[]', file);
        });

        this.setState({
            uploading: true,
        });

        // You can use any AJAX library you like
        // reqwest({
        //     url: '//jsonplaceholder.typicode.com/posts/',
        //     method: 'post',
        //     processData: false,
        //     data: formData,
        //     success: () => {
        //         this.setState({
        //             fileList: [],
        //             uploading: false,
        //         });
        //         message.success('upload successfully.');
        //     },
        //     error: () => {
        //         this.setState({
        //             uploading: false,
        //         });
        //         message.error('upload failed.');
        //     },
        // });
    }

    render() {
        const { uploading, fileList } = this.state;
        const { loadingShow } = this.props;
        const props = {
            onRemove: (file) => {
                if(loadingShow) return
                const index = this.state.fileList.indexOf(file);
                const newFileList = this.state.fileList.slice();
                newFileList.splice(index, 1);
                this.props.clearFile(index)
                this.setState({
                    fileList: newFileList,
                });
            },
            beforeUpload: (file) => {
                const { fileList } = this.state
                if (!this.props.isMultiple && fileList.length) {
                    return false
                }
                this.setState({
                    fileList: [...fileList, file],
                })
                this.props.changeFile(file)
                return false;
            },
            fileList,
            disabled: loadingShow
        };

        return (
            <div>
                <Upload.Dragger {...props}>
                    <p className="ant-upload-drag-icon">
                        <Icon type="inbox" />
                    </p>
                    <p className="ant-upload-text">单击或拖动文件到此区域进行上传</p>
                </Upload.Dragger>
                {/* <Button
                    type="primary"
                    onClick={this.handleUpload}
                    disabled={fileList.length === 0}
                    loading={uploading}
                    style={{ marginTop: 16 }}
                >
                    {uploading ? '上传中...' : '开始上传'}
                </Button> */}
            </div>
        );
    }
}

export default AutoUpload;