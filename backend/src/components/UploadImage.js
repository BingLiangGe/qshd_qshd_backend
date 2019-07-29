import { Upload, Icon, Modal, message, Carousel } from 'antd';
import React, { Component } from 'react'
import PropTypes from 'prop-types'
import { defaultData, api } from '@/services/batteryLose';
import axios from 'axios';
import { getVersion } from '@/utils/request';
import { isSuccess } from '@/configs/error';
import { config } from '@/configs';
const { appKey } = config;
import "./uploadImage.less"
const confirm = Modal.confirm;


const styles = {
    iconsItem: {
        width: "50px",
        height: "50px",
        lineHeight: "50px",
        fontSize: "40px",
        position: "absolute",
    },
    iconLeft: {
        left: "-100px",
        top: "50%",
    },
    iconRight: {
        right: "-100px",
        top: "50%",
    },
}

/**
 * @param pageType 1=申请恢复账号, 2=审核恢复账号
 * @param uploadImgQuery 上传图片
 * @param handleRemoveQuery 删除图片
 * @param fileList [uid, name, status, url] 
 * @param setValue 上传/删除后的回调
 */
class UploadImage extends Component {
    constructor(props) {
        super(props)
        this.state = {
            previewVisible: false,
            previewImage: '',
            carouselRef: null,
            carouselCurrent: 0,
        };
    }

    handleCancel = () => this.setState({ previewVisible: false })

    handlePreview = (file) => {
        this.setState({
            previewImage: { url: file.url || file.thumbUrl, id: file.uid },
            previewVisible: true,
        });
    }

    handleChange = ({ fileList, file, event }) => {
        // const { lossRecordId, setValue } = this.props

    }

    handleUpload = async (file) => {
        const { paramList, setValue, fileList, uploadImgQuery } = this.props
        const formData = new FormData();
        formData.append('fileName', file);
        for (let i in paramList) {
            formData.append(i, paramList[i])
        }
        formData.append('type', "0");
        const Authorization = localStorage.getItem('access_token');
        const res = await axios.post(uploadImgQuery, formData, {
            headers: {
                Authorization,
                Version: getVersion(uploadImgQuery)
            }
        });
        if (isSuccess(res.data)) {
            const result = res.data.data
            if (result) {
                if (result.path) {
                    message.success('上传图片成功');
                    const urlList = result.path.split("/")
                    setValue && setValue({
                        ImgList: [...fileList, {
                            uid: result.id,
                            name: urlList[urlList.length - 1],
                            status: 'done',
                            url: result.path,
                        }]
                    })
                } else {
                    message.error("返回图片路径为空")
                }
            } else {
                message.error('上传图片失败');
            }
        }
    }

    handleRemove = async ({ newFileList, id }) => {
        const { setValue, handleRemoveQuery } = this.props
        const Authorization = localStorage.getItem('access_token');
        axios.post(handleRemoveQuery, {
            appKey,
            data: {
                imgId: id,
            },
            version: getVersion(handleRemoveQuery)
        }).then((res) => {
            if (isSuccess(res.data)) {
                const result = res.data.data
                if (result) {
                    setValue({ ImgList: newFileList, remove: id })
                } else {
                    message.error('删除图片失败');
                }
            }
        })
    }

    next = () => {
        const { fileList } = this.props
        const { carouselCurrent } = this.state
        if (carouselCurrent !== (fileList.length - 1)) {
            this.carouselRef.refs.slick.slickNext()
        } else {
            message.warning("不要点了,已经是最后一张了 ^_^")
        }
    }
    prev = () => {
        const { carouselCurrent } = this.state
        if (carouselCurrent !== 0) {
            this.carouselRef.refs.slick.slickPrev()
        } else {
            message.warning("不要点了,前面没有更多图片了 ^_^")
        }
    }

    afterChangeCarousel = (current) => {
        this.setState({ carouselCurrent: current })
    }

    renderCarouseImgs = () => {
        const { previewImage } = this.state;
        const { fileList } = this.props
        let imgArr = []
        fileList.forEach(item => {
            if (previewImage.id === item.uid) {
                imgArr.unshift(<img style={{ width: '100%' }} src={item.url} />)
            } else {
                imgArr.push(<img style={{ width: '100%' }} src={item.url} />)
            }
        })
        return imgArr
    }

    render() {
        const { previewVisible, previewImage } = this.state;
        const { fileList, setValue, lossRecordId, pageType } = this.props
        const uploadButton = (
            <div>
                <Icon type="plus" />
            </div>
        );
        const parameter = {
            accept: "image/*",
            showUploadList: {
                showPreviewIcon: true,
                showRemoveIcon: pageType === 2,
            },
            onRemove: (file) => {
                confirm({
                    title: '你确认要删除当前图片?',
                    content: <img style={{ width: '100%' }} src={file.url} />,
                    okText: '删除',
                    okType: 'danger',
                    cancelText: '取消',
                    onOk: () => {
                        const index = fileList.indexOf(file);
                        const id = fileList[index].uid
                        const newFileList = fileList.slice();
                        newFileList.splice(index, 1);
                        if (id) {
                            this.handleRemove({ newFileList, id })
                        }
                    },
                });

            },
            beforeUpload: (file) => {
                this.handleUpload(file)
                return false;
            },
            onChange: this.handleChange,
            listType: "picture-card",
            className: "upload-list-inline",
            onPreview: this.handlePreview,
            fileList: fileList.slice(pageType === 2 ? 0 : -4),
        };
        return (
            <div className="clearfix" >
                <Upload
                    {...parameter}
                >
                    {uploadButton}
                </Upload>
                {
                    previewVisible && (
                        <Modal visible={previewVisible} footer={null} onCancel={this.handleCancel}>
                            <div>
                                <Icon type="left-circle" onClick={this.prev} style={{ ...styles.iconsItem, ...styles.iconLeft }} />
                                <Carousel
                                    afterChange={this.afterChangeCarousel}
                                    dots={false}
                                    ref={el => (this.carouselRef = el)}
                                >
                                    {this.renderCarouseImgs()}
                                </Carousel>
                                {/* <img alt="example" style={{ width: '100%' }} src={previewImage} /> */}
                                <Icon type="right-circle" onClick={this.next} style={{ ...styles.iconsItem, ...styles.iconRight }} />
                            </div>
                        </Modal>
                    )
                }
            </div>
        );
    }
}

UploadImage.propTypes = {
    fileList: PropTypes.array
}

UploadImage.defaultProps = {
    fileList: []
}

export default UploadImage