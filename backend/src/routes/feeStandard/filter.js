/**
 * Created by lcchen on 2018/07/10.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';
import Export from '../../components/export';
import { columns } from './table';
import FilterBottons from "@/components/FilterBottons"

const styles = {
    main: {
        margin: '1em 0',
        marginBottom: '3.7em'
    },
    select: {
        width: '10em'
    },
    input: {
        width: '16em',
        margin: '0 1em'
    },
    dr: {
        display: 'inline-block',
        paddingLeft: '1em',
        paddingRight: '1em',
    },
    but: {
        marginRight: '1em'
    },
    s: {
        float: 'right'
    },
    rd: {
        float: 'right',
        paddingTop: '10px',
        paddingRight: '1em'
    },
    searchBox: {
        padding: '10px',
        borderRadius: '6px'
    }
};

class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            workStatusKey: '',
        };
    }

    getQueryData(reload) {
        const { keyWord } = this.state;
        return {
            name: keyWord,
            random: reload === 1 ? Math.random() : undefined,
        };
    }

    add = () => {
        this.props.dispatch({
            type: 'feeStandard/set',
            payload: {
                detail: {}
            }
        });
    }

    openModal = () => {
        const { keys } = this.props;
        if (keys && keys.length) {
            this.setState({ modalVisible: true });
        } else {
            message.warn('请选择要删除的选项');
        }
    }

    delete = () => {
        const { keys } = this.props;
        this.props.dispatch({
            type: 'feeStandard/remove',
            payload: keys,
            success: () => {
                this.setState({ modalVisible: false });
            }
        });
    }

    search = (reload) => {
        // 收集参数，调用上层
        const data = this.getQueryData(reload);
        this.props.query(data);
    }

    reset = () => {
        // 清理参数，调用上层
        this.setState({
            keyWord: undefined,
        }, this.search);
    }

    render() {
        const { keyWord, modalVisible } = this.state;
        const { keys, exportTitle, feeStandard: { tableDisplay } } = this.props;
        return (
            <div style={styles.main}>
                <div style={styles.searchBox}>

                    <Input onPressEnter={this.search} placeholder="输入收费名称关键字" style={styles.input} value={keyWord} onChange={e => this.setState({ keyWord: e.target.value })} />

                    <div style={styles.s}>
                        <FilterBottons search={this.search} reset={this.reset} />
                    </div>
                </div>
                <div style={styles.rd}>
                    <Export
                        columns={columns}
                        title={exportTitle}
                        queryData={this.getQueryData()}
                        tableDisplay={tableDisplay}
                        ids={keys}
                    />
                    <Button
                        type="primary"
                        style={styles.but}
                        onClick={this.add}
                        icon="plus"
                        className="opt-but"
                    >
                        添加
					</Button>
                    <Button
                        icon="close"
                        type="primary"
                        className="opt-but"
                        onClick={this.openModal}
                    >
                        删除
					</Button>
                </div>
                <Modal
                    title="删除选项"
                    visible={modalVisible}
                    onOk={this.delete}
                    onCancel={() => this.setState({ modalVisible: false })}
                >
                    确定要删除所选的选项吗？
				</Modal>
            </div>
        );
    }
}

export default IndexFilter;
