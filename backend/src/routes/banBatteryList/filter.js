/**
 * 按原型只有一个新建按钮
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Link } from 'dva/router';
import { Button, message, Modal, Row, Col } from 'antd';

const confirm = Modal.confirm;

const styles = {
    main: {
        margin: '1em 0'
    },
    bv: {
        float: 'right',
        paddingTop: '6px'
    },
    select: {
        width: '10em'
    },
    rp: {
        display: 'inline-block',
        width: '200px',
        borderLeft: '1px solid #ccc',
        paddingLeft: '10px'
    },
    input: {
        width: '10em',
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
    head: {
        display: 'inline-block',
        fontSize: '2em',
        paddingLeft: '15px',
        marginRight: '70px'
    },
    tab: {
        display: 'inline-block'
    }
};

class Filter extends Component {

    ok = () => {
        const { dispatch, ids } = this.props;
        dispatch({
            type: 'deviceGroup/delGroup',
            payload: ids,
        });
    }

    render() {
        const { user, ids, query } = this.props;
        return (
            <div className="filterPageMain">
                <Row type="flex" justify="space-between">
                    <Col>
                        <h3 style={styles.head}>分组列表</h3>
                    </Col>
                    <Col>
                        <Row type="flex" justify="end">
                            <Col>
                                <Button
                                    type="primary"
                                    style={styles.but}
                                    icon="plus"
                                    className="opt-but"
                                    onClick={this.props.add}
                                >
                                    添加
							    </Button>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </div>
        );
    }
}

Filter.propTypes = {

};


export default connect(
    ({ app }) => ({ user: app.user })
)(Filter);
