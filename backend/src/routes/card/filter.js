
import React, { Component, PropTypes } from 'react';
import { Button, Input, Modal, Select, message } from 'antd';
import { importCard } from '../../services/card';
import { isSuccess } from '../../configs/error';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '20px'
    },
    select: {
        width: '12em',
        paddingLeft: '1em',
        marginRight: '10px'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px',
    },
    input: {
        width: '12em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        borderLeft: '1px solid #ccc'
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        marginTop: '2em'
    },
    tie: {
        fontSize: '18px',
        paddingLeft: '15px',
        paddingBottom: '10px',
        paddingTop: '20px',
        display: 'inline-block'
    },
    div: {
        padding: '0 1em',
        borderRight: '1px solid #ccc',
        borderLeft: '1px solid #ccc',
        display: 'inline'
    }
};

const agentNameList = [
    { name: '充值卡号', value: '' },
];
const statusList = [
    { name: '充值卡状态', value: '' },
    { name: '使用中', value: '1' },
    { name: '停用', value: '2' }
];

class Filter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            status: '',
            openModalVisible: false,
            closeModalVisible: false,
            deleteModalVisible: false
        };
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ openModalVisible: true });
        } else {
            message.warning('请选择要启用的充值卡');
        }
    }

    opencard = () => {
        this.setState({ openModalVisible: false });
        const { keys, open } = this.props;
        open(keys);
    }

    closeModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ closeModalVisible: true });
        } else {
            message.warning('请选择要禁用的充值卡');
        }
    }

    closecard = () => {
        this.setState({ closeModalVisible: false });
        const { keys, close } = this.props;
        close(keys);
    }

    deleteModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ deleteModalVisible: true });
        } else {
            message.warning('请选择要删除的充值卡');
        }
    }

    deletecard = () => {
        this.setState({ deleteModalVisible: false });
        const { keys, dele } = this.props;
        dele(keys);
    }

    cardNumChange = e => {
        this.setState({ cardNum: e.target.value.replace(/(^\s*)|(\s*$)/g, "") });
    }

    cartStatusChange = status => {
        this.setState({ status });
    }

    search = () => {
        const { query } = this.props;
        const { cardNum, status } = this.state;
        const queryData = {
            cardNum: cardNum !== '' ? cardNum : undefined,
            status: status !== '' ? status : undefined
        };
        query(queryData);
    }


    reset = () => {
        this.setState({
            cardNum: '',
            status: ''
        }, this.search);
    }

    importFile = async () => {
        const file = this.file.files[0];
        if (this.uploading) return;
        this.uploading = true;

        const res = await importCard(file, e => {
        });
        this.uploading = false;
        if (isSuccess(res)) {
            message.success('上传成功');
        }
    }

    render() {
        const { cardNum, status, openModalVisible, closeModalVisible, deleteModalVisible } = this.state;
        return (
            <div style={styles.main}>
                <div>
                    <Select style={styles.select} value="" >
                        {agentNameList.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <Input onPressEnter={this.search} placeholder="输入关键字" style={styles.input} value={cardNum} onChange={this.cardNumChange} />
                    <Select style={styles.select} value={status} onChange={this.cartStatusChange}>
                        {statusList.map(o => <Option value={o.value}>{o.name}</Option>)}
                    </Select>
                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div>
                    <h3 style={styles.tie}>充值卡列表</h3>
                    <div style={styles.bv}>
                        <input ref={d => this.file = d} type="file" style={{ display: 'none' }} onChange={this.importFile} />
                        <Button onClick={() => this.file.click()} icon="upload" className="opt-but">导入</Button>
                        <Button style={styles.but} onClick={this.openModal} icon="check-square-o" className="opt-but">启用</Button>
                        <Button onClick={this.closeModal} icon="minus-circle-o" className="opt-but">禁用</Button>
                        {/* <Button icon="delete" onClick={this.deleteModal}>删除</Button> */}
                    </div>
                </div>
                <Modal
                    title="启用充值卡"
                    visible={openModalVisible}
                    onOk={this.opencard}
                    onCancel={() => this.setState({ openModalVisible: false })}
                >
                    确定要启用选中的充值卡？
				</Modal>
                <Modal
                    title="禁用充值卡"
                    visible={closeModalVisible}
                    onOk={this.closecard}
                    onCancel={() => this.setState({ closeModalVisible: false })}
                >
                    确定要禁用选中的充值卡？
				</Modal>
                <Modal
                    title="删除充值卡"
                    visible={deleteModalVisible}
                    onOk={this.deletecard}
                    onCancel={() => this.setState({ deleteModalVisible: false })}
                >
                    确定要删除选中的充值卡？
				</Modal>
            </div>
        );
    }
}

Filter.propTypes = {
    keys: PropTypes.array.isRequired, // 选中的行
    query: PropTypes.func.isRequired, // 搜索点击事件
    open: PropTypes.func.isRequired, // 启用充值卡
    close: PropTypes.func.isRequired, // 禁用充值卡
    dele: PropTypes.func.isRequired // 删除充值卡
};

export default Filter;
