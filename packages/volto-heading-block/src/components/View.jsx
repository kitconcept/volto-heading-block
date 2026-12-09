import React from 'react';
import Slugger from 'github-slugger';
import { withBlockExtensions } from '@plone/volto/helpers/Extensions';
import { normalizeString } from '@plone/volto/helpers/Utils/Utils';
import config from '@plone/volto/registry';

const HeadingView = (props) => {
  const { className, data, id } = props;
  const Element = data.tag || 'h2';
  const anchor = data.heading
    ? Slugger.slug(normalizeString(data.heading)) || `${id}-0`
    : undefined;
  const show_alignment = config.blocks?.blocksConfig?.heading?.show_alignment;

  return (
    <>
      {data && (
        <div className={['block heading', className].filter(Boolean).join(' ')}>
          <div className="heading-wrapper">
            <Element
              id={anchor}
              style={show_alignment ? { textAlign: data.alignment } : {}}
              className="heading"
            >
              {data?.heading || ''}
            </Element>
          </div>
        </div>
      )}
    </>
  );
};

export default withBlockExtensions(HeadingView);
