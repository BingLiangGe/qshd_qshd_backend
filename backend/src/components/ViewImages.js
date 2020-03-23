import React, { Component, PropTypes } from 'react'
import Viewer from 'react-viewer'
import 'react-viewer/dist/index.css'

/**
 * @params btnName: 按钮名称, 不传则不显示按钮, PropTypes.string.isRequired,
 * @params 按钮title, btnTitle: PropTypes.string,
 * @params 图片: [{src: "xxx", alt: "xxx"}, ...] || ["图片地址", "图片地址", ...] || "图片地址", 必须的
 */
class ViewImages extends Component {
    constructor(props) {
        super(props)
        this.state = {
            visible: false
        }
    }

    render() {
        const { btnName, btnTitle, imgMsg, style = {} } = this.props
        const { visible } = this.state

        return (
            <div style={{ ...style }}>
                {btnName && <a onClick={() => {
                    this.setState({ visible: !visible })
                }} title={btnTitle || ""}>{btnName}</a>}
                <Viewer
                    visible={visible}
                    onClose={() => {
                        this.setState({ visible: false })
                    }}
                    images={
                        imgMsg instanceof Array ?
                            imgMsg.map(item => {
                                return {
                                    src: item.src || item.path || item.imgUrl || item,
                                    alt: item.alt || item.imgName || ""
                                }
                            })
                            :
                            [{ src: imgMsg, alt: "" }]
                    }
                />
            </div>
        )
    }
}

ViewImages.propTypes = {
    btnName: PropTypes.string.isRequired,
    btnTitle: PropTypes.string,
    imgMsg: PropTypes.oneOfType([
        PropTypes.string.isRequired,
        PropTypes.array.isRequired
    ])
}

export default ViewImages
